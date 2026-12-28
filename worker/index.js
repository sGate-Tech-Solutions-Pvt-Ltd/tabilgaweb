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

    return env.ASSETS.fetch(request);
  },
};
