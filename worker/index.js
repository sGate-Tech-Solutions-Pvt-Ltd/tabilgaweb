/*
 * Production Worker entry (wrangler.toml: main). This deployment is a plain
 * Cloudflare Worker with static assets, not Cloudflare Pages, so the
 * Pages-only `functions/` folder convention does nothing here — this file is
 * what actually has to intercept the handful of routes src/api/checkout.js,
 * src/api/liveHome.js, src/api/woocommerce.js and src/api/wp.js/wordpress.js
 * call, proxying them to tabilga.kg, and otherwise fall back to serving the
 * built SPA from the assets binding. Mirrors the vite dev-server proxies in
 * vite.config.js (see its comments for why each route exists) and forwards
 * Set-Cookie back (Domain stripped, since tabilga.kg's cookie domain isn't
 * valid for this Worker's own origin) so the browser keeps tabilga.kg's
 * WooCommerce session across calls to these routes. GETs under /store-api/
 * products* and all of /wp-api/ are cached at the edge (cachedProxy below):
 * that data rarely changes and was previously re-fetched from tabilga.kg on
 * every single visitor's page load.
 */

import { issueCaptchaChallenge, submitCallback } from "./gfCallback.js";
import { getPageMeta, injectPageMeta } from "./seoMeta.js";
import { resolveStorefrontKind } from "./routeKind.js";
import { injectSsrHtml } from "./ssrInject.js";
// Built by `npm run build` (vite build --ssr src/entry-server.jsx --outDir
// dist-ssr) — not vendored, must exist before `wrangler deploy`/`dev`.
import { render as renderStorefront } from "../dist-ssr/entry-server.js";

const STORE_API_PREFIX = "/store-api";
const WP_API_PREFIX = "/wp-api";

// Edge cache for read-only catalog/content GETs (src/api/woocommerce.js,
// wp.js, wordpress.js) — these used to hit tabilga.kg straight from every
// visitor's browser on every page load. Cart/checkout stay off this path
// (still proxied uncached below) since they carry per-visitor session state
// that must never be served from a shared cache.
const CACHE_TTL_SECONDS = {
  products: 60, // prices/stock can change; keep this short
  wp: 300, // posts/categories/tags/pages change rarely
  liveHome: 60, // matches src/api/liveHome.js's own client-side cache window
};

// How long an entry physically stays in the edge cache, regardless of
// ttlSeconds (its "fresh" window): long enough that a visitor arriving after
// ttlSeconds has passed still gets served instantly from the stale copy
// (below) instead of waiting on tabilga.kg, while a background refresh
// brings the entry back up to date for the next request.
const STALE_STORAGE_TTL_SECONDS = 3600;

// How long a request will wait for src/entry-server.jsx's render() before
// giving up and serving the plain client-rendered shell instead — a page
// whose tabilga.kg data isn't cached yet can take several seconds to
// server-render; real visitors shouldn't be made to wait that long just so
// one of them can warm the cache for the next one.
const SSR_RENDER_BUDGET_MS = 4000;

// A second, shorter cap for the title/OG-only lookup servePage falls back to
// once SSR_RENDER_BUDGET_MS has already run out — a separate set of
// tabilga.kg calls, not covered by the render budget above, that must still
// never be allowed to block the fallback response indefinitely.
const META_FALLBACK_BUDGET_MS = 1500;

// How long a fully-rendered SSR page (HTML + meta, post-injection) stays
// fresh in its own edge-cache entry, keyed by this Worker's own request URL
// — distinct from CACHE_TTL_SECONDS above, which caches the raw tabilga.kg
// *data* a render consumes. Caching the rendered page itself means a repeat
// visit is served instantly without redoing any of that render's own cache
// lookups (each a real, if fast, Cache API round trip) or React work, and —
// unlike the data cache alone — guarantees real SSR content shows up in
// view-source whenever *any* earlier visitor warmed this exact URL, instead
// of only when every one of that render's several data fetches happens to
// still be warm at once.
const PAGE_CACHE_TTL_MS = 120_000;

async function buildFullPage(request, url, ctx, assetResponse, cachedJson) {
  // Resolving what kind of page this is lives here, inside the same budget
  // as the render below, rather than as a separate await before servePage
  // is ever called: it has its own uncapped-until-cached cost (slug lookups
  // against tabilga.kg, see routeKind.js), and a slow resolution shouldn't
  // eat into the render's own time on top of its own.
  const kind = await resolveStorefrontKind(url.pathname, url.searchParams, cachedJson).catch(() => "other");
  if (kind === "other") return null; // not a storefront page; caller falls back to meta-only

  const rendered = await renderStorefront(request, ctx);
  let page = injectSsrHtml(assetResponse, rendered);
  const meta = await getPageMeta(url.pathname, url.searchParams, cachedJson).catch(() => null);
  if (meta) page = injectPageMeta(page, meta, url.origin);
  return page;
}

/*
 * Serves a storefront page (home/category/product/...) from its own
 * full-page edge cache when possible, so a repeat visit — by anyone,
 * crawler or real visitor — gets real SSR content instantly rather than
 * redoing the whole render (and its several per-fetch cache lookups) on
 * every single request. Falls back to a live render raced against
 * SSR_RENDER_BUDGET_MS when nothing's cached yet, and finally to the plain
 * shell + meta if even that doesn't finish in time — same guarantee as
 * before: no visitor ever waits long, this only adds a faster common case.
 * Called for every HTML GET, storefront or not: buildFullPage above decides
 * whether a given URL even needs an SSR render, so that decision shares this
 * same time budget instead of running unbounded in front of it.
 */
// Shared by servePage below (a live visitor request) and warmPages (the
// cron, see its own comment) — writes a successfully built page into the
// full-page cache, keyed by its URL, and returns the cacheable copy. Stored
// on KV (env.PAGE_CACHE_KV, see wrangler.toml) rather than caches.default:
// KV replicates globally, so a page warmed in one colo (by the cron, which
// itself only ever runs from a single colo, or by one visitor's request) is
// visible everywhere, not just back in that same colo.
async function cacheRenderedPage(env, cacheKeyUrl, page) {
  const body = await page.clone().text();
  const headers = {};
  for (const [name, value] of page.headers.entries()) headers[name] = value;
  const freshUntil = Date.now() + PAGE_CACHE_TTL_MS;
  const envelope = JSON.stringify({ status: page.status, headers, freshUntil, body });
  await env.PAGE_CACHE_KV.put(cacheKeyUrl, envelope, { expirationTtl: STALE_STORAGE_TTL_SECONDS });

  const responseHeaders = new Headers(page.headers);
  responseHeaders.set("X-Fresh-Until", String(freshUntil));
  return new Response(body, { status: page.status, headers: responseHeaders });
}

async function readCachedPage(env, cacheKeyUrl) {
  const raw = await env.PAGE_CACHE_KV.get(cacheKeyUrl);
  if (!raw) return null;
  const { status, headers, freshUntil, body } = JSON.parse(raw);
  const responseHeaders = new Headers(headers);
  responseHeaders.set("X-Fresh-Until", String(freshUntil));
  return new Response(body, { status, headers: responseHeaders });
}

async function servePage(request, url, ctx, env, assetResponse, cachedJson) {
  const cachedPage = await readCachedPage(env, request.url);
  const freshUntil = cachedPage ? Number(cachedPage.headers.get("X-Fresh-Until")) || 0 : 0;

  if (cachedPage && Date.now() <= freshUntil) return cachedPage;

  const build = async () => {
    const page = await buildFullPage(request, url, ctx, assetResponse.clone(), cachedJson);
    if (!page) return null; // not a storefront page after all (see buildFullPage)
    return cacheRenderedPage(env, request.url, page);
  };

  if (cachedPage) {
    // Stale, not missing: serve it immediately (as cachedProxy/ssrFetch.js
    // do for the data layer) and refresh in the background.
    ctx.waitUntil(build().catch((error) => console.error("SSR page refresh failed", error)));
    return cachedPage;
  }

  // Nothing cached at all yet: race the real build against the time
  // budget. If it wins, this visitor gets real content *and* it's cached
  // for everyone after them; if the budget runs out first, let it keep
  // going in the background and fall back to the plain shell for now.
  const buildPromise = build().catch((error) => {
    console.error("SSR render failed, serving shell instead", error);
    return null;
  });
  const timeout = new Promise((resolve) => setTimeout(resolve, SSR_RENDER_BUDGET_MS, null));
  const page = await Promise.race([buildPromise, timeout]);
  if (page) return page;

  ctx.waitUntil(buildPromise);

  // The render missed its budget above; getPageMeta is a separate set of
  // tabilga.kg lookups (title/OG only, no render) and needs its own, shorter
  // cap — without one, a slow/strained backend could block this fallback
  // response indefinitely, defeating the whole point of falling back.
  const metaPromise = getPageMeta(url.pathname, url.searchParams, cachedJson).catch(() => null);
  const metaTimeout = new Promise((resolve) => setTimeout(resolve, META_FALLBACK_BUDGET_MS, null));
  const meta = await Promise.race([metaPromise, metaTimeout]);
  if (meta) return injectPageMeta(assetResponse, meta, url.origin);
  return assetResponse;
}

async function refreshCache(request, targetUrl, ttlSeconds, cache, cacheKey) {
  const response = await proxy(request, targetUrl);
  if (response.status === 200) {
    const headers = new Headers(response.headers);
    // Never replay a Set-Cookie to other visitors from a shared cache entry.
    headers.delete("set-cookie");
    headers.set("Cache-Control", `public, max-age=${STALE_STORAGE_TTL_SECONDS}`);
    headers.set("X-Fresh-Until", String(Date.now() + ttlSeconds * 1000));
    const toCache = new Response(response.clone().body, { status: response.status, headers });
    await cache.put(cacheKey, toCache);
  }
  return response;
}

/*
 * Stale-while-revalidate: once an entry exists, every request gets it back
 * instantly (cache.match is a local edge lookup, no origin round trip) even
 * after it's past its "fresh" window — a background refresh (ctx.waitUntil,
 * doesn't block the response) brings it current for next time. Only the very
 * first request ever for a given URL pays tabilga.kg's full ~2-6s latency;
 * every request after that, fresh or stale, is fast.
 */
async function cachedProxy(request, targetUrl, ttlSeconds, ctx) {
  if (request.method !== "GET") return proxy(request, targetUrl);

  const cache = caches.default;
  const cacheKey = new Request(targetUrl, { method: "GET" });
  const cached = await cache.match(cacheKey);

  if (cached) {
    const freshUntil = Number(cached.headers.get("X-Fresh-Until")) || 0;
    if (Date.now() > freshUntil) {
      ctx.waitUntil(refreshCache(request, targetUrl, ttlSeconds, cache, cacheKey));
    }
    return cached;
  }

  return refreshCache(request, targetUrl, ttlSeconds, cache, cacheKey);
}

/*
 * Pre-warms the handful of hottest, exact-URL-matchable queries on a timer
 * (wrangler.toml's [triggers] cron calls `scheduled` below every minute), so
 * even the very first visitor in a while never has to wait on tabilga.kg:
 * the cache is kept fresh proactively instead of only the first time a real
 * request happens to need it. cachedProxy already no-ops when an entry is
 * still fresh, so most ticks just confirm the cache rather than re-fetching.
 * These mirror the literal queries src/pages/Home.jsx and the catalog/blog
 * nav actually make — if those change, update the paths here too.
 */
// Built with URLSearchParams, same as the source functions they mirror, so
// the encoding (comma → %2C, param order) matches byte for byte — a warmed
// entry only helps if a real request's URL is identical to its cache key.
const POST_CATEGORIES_PARAMS = new URLSearchParams(); // wordpress.js: getPostCategories
POST_CATEGORIES_PARAMS.set("per_page", "100");
POST_CATEGORIES_PARAMS.set("hide_empty", "true");
POST_CATEGORIES_PARAMS.set("_fields", "id,name,slug,count,link");

const POPULAR_TAGS_PARAMS = new URLSearchParams({ // wp.js: getPopularTags (limit=6 default → per_page=12)
  orderby: "count",
  order: "desc",
  per_page: "12",
  _fields: "id,name,slug,count",
});

// wp.js: getPageBySlug, for the pages pageInternalPath hand-routes (see its
// PAGE_ROUTES) — the content every visitor to these pages waits on.
const STATIC_PAGE_SLUGS = ["home", "dostavka", "tseny", "oplata", "kontakty", "arenda"];

const WARM_URLS = [
  { target: "https://www.tabilga.kg/", ttl: CACHE_TTL_SECONDS.liveHome }, // Home.jsx: live-home scrape
  { target: "https://www.tabilga.kg/wp-json/wc/store/products?per_page=8&orderby=date&order=desc", ttl: CACHE_TTL_SECONDS.products }, // Home.jsx: NewProductsSection "newest"
  { target: "https://www.tabilga.kg/wp-json/wc/store/products?per_page=2&orderby=date&order=desc", ttl: CACHE_TTL_SECONDS.products }, // Home.jsx: BestSellersSection "newest"
  // catalog nav: getAllCategories, every page — 272 categories as of writing
  // (3 pages at per_page=100); getAllPages() fetches page 1, then every
  // remaining page in parallel, so leaving pages 2+ cold here means every
  // SSR'd page pays a live, uncached tabilga.kg round trip for them on top
  // of page 1's.
  { target: "https://www.tabilga.kg/wp-json/wc/store/products/categories?per_page=100&page=1", ttl: CACHE_TTL_SECONDS.products },
  { target: "https://www.tabilga.kg/wp-json/wc/store/products/categories?per_page=100&page=2", ttl: CACHE_TTL_SECONDS.products },
  { target: "https://www.tabilga.kg/wp-json/wc/store/products/categories?per_page=100&page=3", ttl: CACHE_TTL_SECONDS.products },
  { target: "https://www.tabilga.kg/wp-json/wc/store/products/attributes", ttl: CACHE_TTL_SECONDS.products }, // sidebarFilters.js: getAttributes, every category page
  { target: "https://www.tabilga.kg/wp-json/wp/v2/categories?slug=charity&_fields=id", ttl: CACHE_TTL_SECONDS.wp }, // blog nav: getCategoryIdBySlug
  { target: "https://www.tabilga.kg/wp-json/wp/v2/categories?slug=lotereya&_fields=id", ttl: CACHE_TTL_SECONDS.wp },
  { target: `https://www.tabilga.kg/wp-json/wp/v2/categories?${POST_CATEGORIES_PARAMS}`, ttl: CACHE_TTL_SECONDS.wp }, // every blog page's sidebar/nav
  { target: `https://www.tabilga.kg/wp-json/wp/v2/tags?${POPULAR_TAGS_PARAMS}`, ttl: CACHE_TTL_SECONDS.wp }, // Charity/Lotereya/MonthArchive/TagPosts/AuthorPage sidebars
  ...STATIC_PAGE_SLUGS.map((slug) => ({
    target: `https://www.tabilga.kg/wp-json/wp/v2/pages?slug=${slug}&_fields=id,slug,title,content`,
    ttl: CACHE_TTL_SECONDS.wp,
  })),
];

async function warmCache(ctx) {
  await Promise.all(
    WARM_URLS.map(({ target, ttl }) => {
      const request = new Request(target, { method: "GET" });
      return cachedProxy(request, target, ttl, ctx).catch(() => {});
    }),
  );
}

// This Worker's own public hostname — needed only here (servePage and
// buildFullPage always have a real request's own url.origin to use) since
// the cron below has no incoming request to read it from. Update this if a
// custom domain is ever put in front of this Worker.
const PUBLIC_ORIGIN = "https://tabilgaweb.tabilga-com.workers.dev";

// How many pages warmPages pre-renders per cron tick. A full category page
// render fans out into several tabilga.kg requests of its own (products,
// sidebar filter attributes/collection-data/term counts, ...), and a single
// Worker invocation has a subrequest ceiling — keep this low enough that
// warming a whole batch, every one cold, still stays well under it.
const CATEGORY_WARM_BATCH_SIZE = 15;

/*
 * Pre-renders and caches the full page (not just the underlying data) for
 * home and every category — not only top-level ones: a subcategory (e.g.
 * Мебель → Диваны) needs the exact same slow, multi-request sidebar-filter
 * chain as a top-level category, and gets none of the SEO/speed benefit
 * otherwise, since it was never covered by this pre-warming — on the same
 * cron as warmCache above, but with no live visitor's time budget to
 * respect. A category page can genuinely take longer to render than
 * SSR_RENDER_BUDGET_MS (it fetches more data than most pages — products,
 * sidebar filters), so left to only ever render on a live request, a page
 * can keep narrowly missing its budget and never land in the cache. Running
 * it here instead gives it as long as it needs, so by the time any real
 * visitor or crawler arrives, the full page is normally already sitting in
 * cache, warm, no 4-second budget gamble involved.
 *
 * There are ~270+ categories, far more than fit in one tick's subrequest
 * budget (see CATEGORY_WARM_BATCH_SIZE) — rather than track a cursor in
 * storage, pick this tick's slice from the current epoch minute, so cron
 * ticks (one a minute, see wrangler.toml) sweep through every category in
 * rotation with no extra state: each one gets re-warmed well within
 * STALE_STORAGE_TTL_SECONDS, so it never actually goes cold for a visitor,
 * even on a tick its own slice skips. Skips anything already fresh within a
 * picked slice — most ticks, for most pages, are a no-op (the data cache
 * above already makes those warm, this just caches the room it finally
 * takes to render it into one page).
 */
async function warmPages(env, ctx) {
  const cachedJson = async (targetUrl) => {
    const res = await cachedProxy(new Request(targetUrl), targetUrl, CACHE_TTL_SECONDS.wp, ctx);
    return res.ok ? res.json() : null;
  };

  const categoryPages = await Promise.all(
    [1, 2, 3].map((page) =>
      cachedJson(`https://www.tabilga.kg/wp-json/wc/store/products/categories?per_page=100&page=${page}`),
    ),
  );
  const allPaths = new Set();
  for (const categories of categoryPages) {
    for (const category of categories ?? []) {
      try {
        allPaths.add(new URL(category.permalink).pathname);
      } catch {
        // unparsable permalink on this one category; skip it, not the rest
      }
    }
  }

  const paths = ["/", ...allPaths];
  const totalBatches = Math.ceil(paths.length / CATEGORY_WARM_BATCH_SIZE);
  const batchIndex = Math.floor(Date.now() / 60_000) % totalBatches;
  const batch = paths.slice(
    batchIndex * CATEGORY_WARM_BATCH_SIZE,
    batchIndex * CATEGORY_WARM_BATCH_SIZE + CATEGORY_WARM_BATCH_SIZE,
  );

  await Promise.all(batch.map((path) => warmOnePage(env, ctx, path, cachedJson)));
}

async function warmOnePage(env, ctx, path, cachedJson) {
  const pageUrl = new URL(path, PUBLIC_ORIGIN);
  const request = new Request(pageUrl.toString());
  const cacheKeyUrl = pageUrl.toString();

  try {
    const cached = await readCachedPage(env, cacheKeyUrl);
    const freshUntil = cached ? Number(cached.headers.get("X-Fresh-Until")) || 0 : 0;
    if (cached && Date.now() <= freshUntil) return; // already warm

    const assetResponse = await env.ASSETS.fetch(request);
    if (!assetResponse.headers.get("content-type")?.includes("text/html")) return;

    const page = await buildFullPage(request, pageUrl, ctx, assetResponse, cachedJson);
    if (page) await cacheRenderedPage(env, cacheKeyUrl, page);
  } catch (error) {
    console.error(`warmPages: failed to pre-render ${path}`, error);
  }
}

// Anti-bot signing key for the "Call Me Back" captcha challenge. Set a real
// one with `wrangler secret put CAPTCHA_SECRET` before shipping — this
// fallback is fine for local `wrangler dev` but must not be relied on in
// production (anyone who reads it can forge challenge answers).
const DEV_CAPTCHA_SECRET = "dev-only-insecure-secret-change-me";
const captchaSecret = (env) => env?.CAPTCHA_SECRET || DEV_CAPTCHA_SECRET;

const FORWARD_REQUEST_HEADERS = [
  "content-type",
  "accept",
  "cookie",
  "x-wc-store-api-nonce",
  "x-requested-with",
];

async function proxy(request, targetUrl) {
  const headers = new Headers();
  for (const name of FORWARD_REQUEST_HEADERS) {
    const value = request.headers.get(name);
    if (value) headers.set(name, value);
  }

  const init = { method: request.method, headers };
  if (request.method !== "GET" && request.method !== "HEAD") {
    init.body = await request.arrayBuffer();
  }

  const upstream = await fetch(targetUrl, init);
  return buildResponse(upstream);
}

function buildResponse(upstream) {
  const headers = new Headers();

  const contentType = upstream.headers.get("content-type");
  if (contentType) headers.set("content-type", contentType);

  const nonce = upstream.headers.get("x-wc-store-api-nonce");
  if (nonce) headers.set("x-wc-store-api-nonce", nonce);

  // Pagination headers: getAllPages() (woocommerce.js) reads X-WP-TotalPages
  // to know how many more pages to fetch. Without this, every paginated
  // endpoint looks like a single page and anything past the first 100 items
  // (categories, tags, attribute terms, ...) is silently dropped.
  for (const name of ["x-wp-total", "x-wp-totalpages"]) {
    const value = upstream.headers.get(name);
    if (value) headers.set(name, value);
  }

  for (const [key, value] of upstream.headers.entries()) {
    if (key.toLowerCase() === "set-cookie") {
      headers.append("set-cookie", stripCookieDomain(value));
    }
  }

  return new Response(upstream.body, { status: upstream.status, headers });
}

function stripCookieDomain(cookie) {
  return cookie.replace(/;\s*[Dd]omain=[^;]+/, "");
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    if (url.pathname === "/live-home" && request.method === "GET") {
      // The slowest single request on the home page (a full tabilga.kg page
      // render, several seconds) and purely public HTML scraped for product
      // ids (src/api/liveHome.js) — safe and valuable to cache at the edge.
      return cachedProxy(request, "https://www.tabilga.kg/", CACHE_TTL_SECONDS.liveHome, ctx);
    }

    if (url.pathname === "/live-checkout" && request.method === "GET") {
      return proxy(request, "https://www.tabilga.kg/checkout/");
    }

    if (url.pathname === "/checkout-ajax" && request.method === "POST") {
      return proxy(request, "https://www.tabilga.kg/?wc-ajax=checkout");
    }

    if (url.pathname === "/callback-captcha" && request.method === "GET") {
      const challenge = await issueCaptchaChallenge(captchaSecret(env));
      return Response.json(challenge);
    }

    if (url.pathname === "/callback-ajax" && request.method === "POST") {
      const body = await request.json().catch(() => null);
      const result = await submitCallback(captchaSecret(env), body);
      return Response.json(result, { status: result.ok ? 200 : 400 });
    }

    if (url.pathname === STORE_API_PREFIX || url.pathname.startsWith(`${STORE_API_PREFIX}/`)) {
      const path = url.pathname.slice(STORE_API_PREFIX.length);
      const targetUrl = `https://www.tabilga.kg/wp-json/wc/store${path}${url.search}`;
      // /products* only: read-only catalog data, safe to cache by URL.
      // /cart, /checkout etc. carry session state and must stay uncached.
      if (path === "/products" || path.startsWith("/products/")) {
        return cachedProxy(request, targetUrl, CACHE_TTL_SECONDS.products, ctx);
      }
      return proxy(request, targetUrl);
    }

    if (url.pathname === WP_API_PREFIX || url.pathname.startsWith(`${WP_API_PREFIX}/`)) {
      const path = url.pathname.slice(WP_API_PREFIX.length);
      const targetUrl = `https://www.tabilga.kg/wp-json/wp/v2${path}${url.search}`;
      return cachedProxy(request, targetUrl, CACHE_TTL_SECONDS.wp, ctx);
    }

    if (request.method === "GET") {
      let assetResponse = await env.ASSETS.fetch(request);
      if (assetResponse.headers.get("content-type")?.includes("text/html")) {
        // Only the SPA shell (not_found_handling: "single-page-application"
        // in wrangler.toml serves it for any unmatched path) is HTML here;
        // real asset requests (.js/.css/images) never reach this branch.
        const cachedJson = async (targetUrl) => {
          const res = await cachedProxy(new Request(targetUrl), targetUrl, CACHE_TTL_SECONDS.wp, ctx);
          return res.ok ? res.json() : null;
        };

        return servePage(request, url, ctx, env, assetResponse, cachedJson);
      }
      return assetResponse;
    }

    return env.ASSETS.fetch(request);
  },

  async scheduled(event, env, ctx) {
    ctx.waitUntil(
      warmCache(ctx).then(() => warmPages(env, ctx)),
    );
  },
};
