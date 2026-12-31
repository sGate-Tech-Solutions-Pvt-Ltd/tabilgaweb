/*
 * Server-side counterpart to src/seo/usePageMeta.js: that hook only fixes
 * document.title/meta for the browser tab and JS-executing crawlers
 * (Googlebot). Anything that reads the page *without* running JS — curl,
 * `view-source:`, and social-link-preview bots (Facebook, Telegram,
 * WhatsApp) — only ever sees this Worker's static index.html response, so
 * for those, the title/meta have to be injected into that HTML here,
 * before it's served. Mirrors the title live tabilga.kg renders for the
 * same path (see usePageMeta.js's own comment for how that was verified).
 */

const SITE_NAME = "Tabilga.kg";

// Mirrors routeKind.js's NOT_RENDERED_SINGLE_SEGMENT (duplicated rather than
// imported, to avoid a circular import — routeKind.js already imports from
// this file). These carry per-visitor session state and no SEO value, so
// there's nothing worth a slug lookup here either: skip straight past it
// instead of paying tabilga.kg's ~2s per-endpoint cost for a title no
// crawler needs.
const NO_META_SINGLE_SEGMENT = new Set([
  "checkout", "cart", "login", "forgot-password", "blog-search",
]);

// Routes rendered by a fixed component in src/App.jsx, not resolved from a
// slug — same titles as their client-side usePageMeta() calls.
const STATIC_TITLES = {
  dostavka: "Доставка",
  tseny: "Цены",
  oplata: "Оплата",
  kontakty: "Контакты",
  arenda: "Аренда",
  lotereya: "Лотерея",
  charity: "Благотворительность",
  "о-компании": "О компании",
};

const MONTH_NAMES = [
  "Январь", "Февраль", "Март", "Апрель", "Май", "Июнь",
  "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь",
];

const NAMED_ENTITIES = {
  amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ",
  laquo: "\u00AB", raquo: "\u00BB", mdash: "\u2014", ndash: "\u2013", hellip: "\u2026",
};

// WP's REST API returns titles/names as HTML (entities included); there's no
// DOM here (Workers, not a browser) to decode them the way decodeHtml() in
// src/api/woocommerce.js does, so this covers the entities tabilga.kg's
// content actually uses (checked by curling live pages — see usePageMeta.js).
function decodeEntities(text = "") {
  return text
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(Number(dec)))
    .replace(/&([a-z]+);/gi, (match, name) => NAMED_ENTITIES[name.toLowerCase()] ?? match);
}

function categoryPathOf(category) {
  try {
    return new URL(category.permalink).pathname;
  } catch {
    return null;
  }
}

const normalizePath = (path) => `/${path.toLowerCase().replace(/^\/+|\/+$/g, "")}/`;

const CATEGORY_PAGE_SIZE = 100;
// index.js's WARM_URLS pre-warms exactly these pages (272 categories, as of
// this writing, across 3 pages) — fetch only this known-safe range in
// parallel. Confirmed directly against tabilga.kg: asking its Store API for
// a page past the real last one doesn't fail fast, it takes 120+ seconds to
// come back (empty) — eagerly fetching a speculative margin beyond the
// pre-warmed range, as an earlier version of this function did, turned every
// category lookup that reached it into exactly that multi-minute hang.
const PARALLEL_CATEGORY_PAGES = 3;

const matchInPage = (categories, wanted) =>
  categories?.find((c) => {
    const p = categoryPathOf(c);
    return p && normalizePath(p) === wanted;
  }) ?? null;

export async function findCategoryByPath(pathname, cachedJson) {
  const wanted = normalizePath(pathname);
  const categoryUrl = (page) =>
    `https://www.tabilga.kg/wp-json/wc/store/products/categories?per_page=${CATEGORY_PAGE_SIZE}&page=${page}`;

  const firstPages = await Promise.all(
    Array.from({ length: PARALLEL_CATEGORY_PAGES }, (_, i) => cachedJson(categoryUrl(i + 1))),
  );
  for (const categories of firstPages) {
    const found = matchInPage(categories, wanted);
    if (found) return found;
  }

  // Beyond the pre-warmed range: only keep going if the last pre-warmed page
  // came back full (so a further page can actually exist) — one at a time
  // from here, since there's no pre-warmed evidence yet of how many more
  // pages there are, and speculatively parallel-fetching unconfirmed ones is
  // the exact mistake explained above.
  const lastKnownPage = firstPages[firstPages.length - 1];
  if (!lastKnownPage || lastKnownPage.length < CATEGORY_PAGE_SIZE) return null;

  for (let page = PARALLEL_CATEGORY_PAGES + 1; ; page += 1) {
    const categories = await cachedJson(categoryUrl(page));
    if (!categories?.length) return null;
    const found = matchInPage(categories, wanted);
    if (found) return found;
    if (categories.length < CATEGORY_PAGE_SIZE) return null;
  }
}

export async function findBySlug(endpoint, slug, fields, cachedJson) {
  const url = `https://www.tabilga.kg/wp-json/wp/v2/${endpoint}?slug=${encodeURIComponent(slug)}&_fields=${fields}`;
  const [found] = (await cachedJson(url)) || [];
  return found ?? null;
}

async function mediaUrl(mediaId, cachedJson) {
  if (!mediaId) return null;
  const media = await cachedJson(
    `https://www.tabilga.kg/wp-json/wp/v2/media/${mediaId}?_fields=source_url`,
  );
  return media?.source_url ?? null;
}

/*
 * Resolves what src/App.jsx's router would show at this path/search into
 * { title, path, og? } (og only where live actually carries og:image/type —
 * products and blog posts; see usePageMeta.js's comment on the rest).
 * Returns null only for routes not worth the extra tabilga.kg round trip
 * (session-only pages, internal /category/:id, /product-tag/:id,
 * /catalog/:tagId ids rather than slugs) — the home page still gets a
 * result (skipTitle: true), since it needs canonical/OG even though its
 * static <title> is already correct.
 * cachedJson(url): GET url as JSON, through the Worker's own edge cache.
 */
export async function getPageMeta(pathname, searchParams, cachedJson) {
  // url.pathname keeps non-ASCII segments percent-encoded (e.g. /о-компании/
  // arrives as /%D0%BE-%D0%BA.../) — decode before any slug/title comparison.
  const segments = pathname.split("/").filter(Boolean).map(decodeURIComponent);

  if (searchParams.has("s")) {
    return { title: `Результаты поиска «${searchParams.get("s")}»`, path: pathname };
  }

  // home: index.html's own <title> is already correct (its order, "Site —
  // tagline", doesn't match fullTitle's "page — Site" below) — skip the
  // title rewrite, but still add canonical/OG, which every page needs and
  // which this early return used to skip along with the title by mistake.
  if (segments.length === 0) return { path: pathname, skipTitle: true, og: { type: "website", title: SITE_NAME } };

  if (segments.length === 1 && STATIC_TITLES[segments[0].toLowerCase()]) {
    return { title: STATIC_TITLES[segments[0].toLowerCase()], path: pathname };
  }

  if (segments.length === 1 && NO_META_SINGLE_SEGMENT.has(segments[0].toLowerCase())) return null;

  if (segments[0] === "author" && segments[1]) {
    const user = await findBySlug("users", segments[1], "name", cachedJson);
    return { title: user ? decodeEntities(user.name) : "Страница не найдена", path: pathname };
  }

  if (segments[0] === "tag" && segments[1]) {
    const tag = await findBySlug("tags", segments[1], "name", cachedJson);
    return { title: tag ? decodeEntities(tag.name) : "Страница не найдена", path: pathname };
  }

  if (segments.length === 2 && /^\d{4}$/.test(segments[0]) && /^\d{1,2}$/.test(segments[1])) {
    const month = Number(segments[1]);
    if (month >= 1 && month <= 12) {
      return { title: `${MONTH_NAMES[month - 1]} ${segments[0]}`, path: pathname };
    }
  }

  // /category/:id, /product-tag/:id, /catalog/:tagId: internal id-based links,
  // not a real tabilga.kg URL — not worth a lookup here.
  if (["category", "product-tag", "catalog"].includes(segments[0])) return null;

  const category = await findCategoryByPath(pathname, cachedJson);
  if (category) return { title: decodeEntities(category.name), path: pathname };

  if (segments.length !== 1) return { title: "Страница не найдена", path: pathname };

  const slug = segments[0];

  // Independent lookups (see routeKind.js for the same pattern) — running
  // them together instead of one after another means a never-before-seen
  // slug costs one ~2s round trip to tabilga.kg, not up to three.
  const [productRef, post, blogCategory] = await Promise.all([
    findBySlug("product", slug, "id", cachedJson),
    findBySlug("posts", slug, "title,excerpt,featured_media", cachedJson),
    findBySlug("categories", slug, "name", cachedJson),
  ]);

  if (productRef) {
    const product = await cachedJson(`https://www.tabilga.kg/wp-json/wc/store/products/${productRef.id}`);
    if (product) {
      const title = decodeEntities(product.name);
      return { title, path: pathname, og: { title, type: "product", image: product.images?.[0]?.src } };
    }
  }

  if (post) {
    const title = decodeEntities(post.title.rendered);
    const image = await mediaUrl(post.featured_media, cachedJson);
    return { title, path: pathname, og: { title, type: "article", image } };
  }

  if (blogCategory) return { title: decodeEntities(blogCategory.name), path: pathname };

  return { title: "Страница не найдена", path: pathname };
}

function escapeAttr(value) {
  return String(value).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
}

function metaTag(attr, value, content) {
  return content ? `<meta ${attr}="${escapeAttr(value)}" content="${escapeAttr(content)}">` : "";
}

/*
 * Rewrites index.html's <title> and appends canonical/og tags for `meta`
 * (from getPageMeta) into the response's <head>, for crawlers/bots that
 * never run the client-side usePageMeta() hook — see this file's own
 * top comment for why both exist.
 */
export function injectPageMeta(response, meta, origin) {
  const url = `${origin}${meta.path}`;
  const extraTags = [
    `<link rel="canonical" href="${escapeAttr(url)}">`,
    metaTag("property", "og:title", meta.og?.title ?? meta.title),
    metaTag("property", "og:type", meta.og?.type),
    metaTag("property", "og:image", meta.og?.image),
    metaTag("property", "og:url", url),
  ].join("");

  const rewriter = new HTMLRewriter();
  if (!meta.skipTitle) {
    const fullTitle = `${meta.title} — ${SITE_NAME}`;
    rewriter.on("title", {
      element(element) {
        element.setInnerContent(fullTitle);
      },
    });
  }
  return rewriter
    .on("head", {
      element(element) {
        element.append(extraTags, { html: true });
      },
    })
    .transform(response);
}
