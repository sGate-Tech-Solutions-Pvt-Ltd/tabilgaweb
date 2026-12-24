// WordPress core REST API (distinct from the WooCommerce Store API in woocommerce.js).
// Used for ordinary content pages (Dostavka, Tseny, ...) that are edited in WP as
// Elementor pages, so `content.rendered` is Elementor-generated HTML.
// Through the /wp-api proxy (vite.config.js in dev, worker/index.js in
// production), which caches these GET reads at the edge, instead of hitting
// tabilga.kg straight from the browser on every visit.
const WP_API_BASE = "/wp-api";

// A page's content never changes during a visit, so fetch it once and share it.
const cache = new Map();

// Not abortable: the fetch is cached and shared across callers, so it must
// outlive any single caller's AbortSignal (e.g. React Strict Mode's
// mount/unmount/remount, which would otherwise abort it for everyone).
export function getPageBySlug(slug) {
  if (!cache.has(slug)) {
    const promise = fetchPageBySlug(slug).catch((error) => {
      cache.delete(slug); // allow a retry after a failure
      throw error;
    });
    cache.set(slug, promise);
  }
  return cache.get(slug);
}

async function fetchPageBySlug(slug) {
  const url = `${WP_API_BASE}/pages?slug=${encodeURIComponent(slug)}&_fields=id,slug,title,content`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Request failed: ${res.status} ${res.statusText}`);
  const [page] = await res.json();
  if (!page) throw new Error(`Page not found: ${slug}`);
  return page;
}

// Uncached, unlike getPageBySlug: a page embedding a Contact Form 7 widget
// (e.g. kontakty) gets a fresh CAPTCHA token and image set baked into its
// content.rendered on every render, so the form needs a fresh fetch each
// time it needs a new CAPTCHA, not the cached page.
export async function fetchPageHtmlFresh(slug) {
  const page = await fetchPageBySlug(slug);
  return page.content.rendered;
}

/* ---------- blog posts (e.g. the Лотерея/Lottery menu page, a post category, not a page) ---------- */

// A category's id never changes, so resolve slug -> id once and share it.
const categoryIdCache = new Map();

export function getCategoryIdBySlug(slug) {
  if (!categoryIdCache.has(slug)) {
    const promise = (async () => {
      const url = `${WP_API_BASE}/categories?slug=${encodeURIComponent(slug)}&_fields=id`;
      const res = await fetch(url);
      if (!res.ok) throw new Error(`Request failed: ${res.status} ${res.statusText}`);
      const [category] = await res.json();
      if (!category) throw new Error(`Category not found: ${slug}`);
      return category.id;
    })().catch((error) => {
      categoryIdCache.delete(slug);
      throw error;
    });
    categoryIdCache.set(slug, promise);
  }
  return categoryIdCache.get(slug);
}

// { posts, totalPages }. Not cached: pagination (and the month filter) means
// a different request each time. `after`/`before` are ISO date strings, for
// the archive widget's "filter to one month" links.
export async function getPostsByCategory(categorySlug, { page = 1, perPage = 10, after, before, signal } = {}) {
  const categoryId = await getCategoryIdBySlug(categorySlug);
  const params = new URLSearchParams({
    categories: categoryId,
    page: String(page),
    per_page: String(perPage),
    _fields: "id,slug,title,excerpt,date,author,featured_media",
  });
  if (after) params.set("after", after);
  if (before) params.set("before", before);
  const res = await fetch(`${WP_API_BASE}/posts?${params}`, { signal });
  if (!res.ok) throw new Error(`Request failed: ${res.status} ${res.statusText}`);
  const posts = await res.json();
  const totalPages = Number(res.headers.get("X-WP-TotalPages")) || 1;
  return { posts, totalPages };
}

// One request for every post's date (small category, ~dozens of posts), then
// grouped client-side into the "Month Year (n)" list WP's own archive widget
// would otherwise render server-side — there's no REST endpoint for it.
export async function getCategoryArchive(categorySlug, { signal } = {}) {
  const categoryId = await getCategoryIdBySlug(categorySlug);
  const params = new URLSearchParams({
    categories: categoryId,
    per_page: "100",
    _fields: "date",
  });
  const res = await fetch(`${WP_API_BASE}/posts?${params}`, { signal });
  if (!res.ok) throw new Error(`Request failed: ${res.status} ${res.statusText}`);
  const posts = await res.json();

  const counts = new Map(); // "YYYY-MM" -> count
  for (const post of posts) {
    const ym = post.date.slice(0, 7);
    counts.set(ym, (counts.get(ym) || 0) + 1);
  }
  return [...counts.entries()]
    .sort(([a], [b]) => (a < b ? 1 : -1))
    .map(([ym, count]) => ({ ym, count }));
}

const MONTH_NAMES = [
  "Январь", "Февраль", "Март", "Апрель", "Май", "Июнь",
  "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь",
];

export function formatArchiveMonth(ym) {
  const [year, month] = ym.split("-").map(Number);
  return `${MONTH_NAMES[month - 1]} ${year}`;
}

// Just the month name, no year — matches the date-archive page's breadcrumb
// ("Табылга » Месяц » Июль"), unlike its own <h1> which does show the year.
export function monthName(ym) {
  const month = Number(ym.split("-")[1]);
  return MONTH_NAMES[month - 1];
}

// A month's post date-range as REST `after`/`before` bounds (before is exclusive).
export function monthDateRange(ym) {
  const [year, month] = ym.split("-").map(Number);
  const after = new Date(Date.UTC(year, month - 1, 1)).toISOString();
  const before = new Date(Date.UTC(year, month, 1)).toISOString();
  return { after, before };
}

// The sitewide "most used tags" cloud (matches the live theme's tag widget —
// the same cloud appears on every post-listing page, not just this category).
export async function getPopularTags({ limit = 6, signal } = {}) {
  const params = new URLSearchParams({
    orderby: "count",
    order: "desc",
    per_page: String(limit * 2), // pad: some tags come back with count 0 and are filtered out
    _fields: "id,name,slug,count",
  });
  const res = await fetch(`${WP_API_BASE}/tags?${params}`, { signal });
  if (!res.ok) throw new Error(`Request failed: ${res.status} ${res.statusText}`);
  const tags = await res.json();
  return tags.filter((tag) => tag.count > 0).slice(0, limit);
}

// Sitewide, unscoped by category — for WP's own date-archive page (/YYYY/MM/).
export async function getPostsByDateRange({ page = 1, perPage = 10, after, before, signal } = {}) {
  const params = new URLSearchParams({
    page: String(page),
    per_page: String(perPage),
    _fields: "id,slug,title,excerpt,date,author,featured_media",
  });
  if (after) params.set("after", after);
  if (before) params.set("before", before);
  const res = await fetch(`${WP_API_BASE}/posts?${params}`, { signal });
  if (!res.ok) throw new Error(`Request failed: ${res.status} ${res.statusText}`);
  const posts = await res.json();
  const totalPages = Number(res.headers.get("X-WP-TotalPages")) || 1;
  return { posts, totalPages };
}

// Sitewide recent posts, for the date-archive page's "Свежие записи" widget.
export async function getRecentPosts({ limit = 5, signal } = {}) {
  const params = new URLSearchParams({
    per_page: String(limit),
    _fields: "id,slug,title",
  });
  const res = await fetch(`${WP_API_BASE}/posts?${params}`, { signal });
  if (!res.ok) throw new Error(`Request failed: ${res.status} ${res.statusText}`);
  return res.json();
}

// Sitewide month grouping (the site has few enough posts for one request to
// cover them all), for the date-archive page's "Архивы" widget.
export async function getSiteArchive({ signal } = {}) {
  const params = new URLSearchParams({ per_page: "100", _fields: "date" });
  const res = await fetch(`${WP_API_BASE}/posts?${params}`, { signal });
  if (!res.ok) throw new Error(`Request failed: ${res.status} ${res.statusText}`);
  const posts = await res.json();

  const months = new Set();
  for (const post of posts) months.add(post.date.slice(0, 7));
  return [...months].sort((a, b) => (a < b ? 1 : -1));
}

const tagSlugCache = new Map();

// For a tag-archive page (/tag/:slug): resolves the tag record by slug,
// matching WP's own /tag/<slug>/ permalink (slug is percent-encoded Cyrillic).
export function getTagBySlug(slug) {
  if (!tagSlugCache.has(slug)) {
    const promise = fetch(`${WP_API_BASE}/tags?slug=${encodeURIComponent(slug)}&_fields=id,name,slug,count`)
      .then((res) => (res.ok ? res.json() : []))
      .then((tags) => tags[0] || null)
      .catch(() => null);
    tagSlugCache.set(slug, promise);
  }
  return tagSlugCache.get(slug);
}

// { posts, totalPages }. Not cached, same as getPostsByCategory: pagination
// means a different request each time. Sitewide — tags span categories.
export async function getPostsByTag(tagId, { page = 1, perPage = 10, signal } = {}) {
  const params = new URLSearchParams({
    tags: String(tagId),
    page: String(page),
    per_page: String(perPage),
    _fields: "id,slug,title,excerpt,date,author,featured_media",
  });
  const res = await fetch(`${WP_API_BASE}/posts?${params}`, { signal });
  if (!res.ok) throw new Error(`Request failed: ${res.status} ${res.statusText}`);
  const posts = await res.json();
  const totalPages = Number(res.headers.get("X-WP-TotalPages")) || 1;
  return { posts, totalPages };
}

const postCache = new Map();

export function getPostBySlug(slug) {
  if (!postCache.has(slug)) {
    const promise = (async () => {
      const url = `${WP_API_BASE}/posts?slug=${encodeURIComponent(slug)}&_fields=id,slug,title,content,date,author,featured_media,tags,categories`;
      const res = await fetch(url);
      if (!res.ok) throw new Error(`Request failed: ${res.status} ${res.statusText}`);
      const [post] = await res.json();
      if (!post) throw new Error(`Post not found: ${slug}`);
      return post;
    })().catch((error) => {
      postCache.delete(slug);
      throw error;
    });
    postCache.set(slug, promise);
  }
  return postCache.get(slug);
}

const tagsByIdsCache = new Map();

// Resolves a post's own `tags` id array into {id,name,slug} objects, for the
// tag chips shown under a post's content (distinct from getPopularTags'
// sitewide cloud).
export function getTagsByIds(ids) {
  if (!ids || ids.length === 0) return Promise.resolve([]);
  const key = [...ids].sort((a, b) => a - b).join(",");
  if (!tagsByIdsCache.has(key)) {
    const promise = fetch(`${WP_API_BASE}/tags?include=${key}&_fields=id,name,slug`)
      .then((res) => (res.ok ? res.json() : []))
      .catch(() => []);
    tagsByIdsCache.set(key, promise);
  }
  return tagsByIdsCache.get(key);
}

// The chronologically-adjacent post in the same category (WP's own
// "previous/next post" nav), found via a date-bounded, single-result query —
// there's no dedicated REST endpoint for this.
export async function getAdjacentPost(categorySlug, date, direction, { signal } = {}) {
  const categoryId = await getCategoryIdBySlug(categorySlug);
  const older = direction === "older";
  const params = new URLSearchParams({
    categories: categoryId,
    orderby: "date",
    order: older ? "desc" : "asc",
    per_page: "1",
    _fields: "id,slug,title",
  });
  params.set(older ? "before" : "after", date);
  const res = await fetch(`${WP_API_BASE}/posts?${params}`, { signal });
  if (!res.ok) throw new Error(`Request failed: ${res.status} ${res.statusText}`);
  const [post] = await res.json();
  return post || null;
}

// `_embed` 500s on this site (a broken plugin integration), so featured
// images and author names are fetched separately, one small request each.
const mediaCache = new Map();

export function getMediaById(id) {
  if (!id) return Promise.resolve(null);
  if (!mediaCache.has(id)) {
    const promise = fetch(`${WP_API_BASE}/media/${id}?_fields=source_url,media_details`)
      .then((res) => (res.ok ? res.json() : null))
      .catch(() => null);
    mediaCache.set(id, promise);
  }
  return mediaCache.get(id);
}

const userCache = new Map();

export function getUserById(id) {
  if (!id) return Promise.resolve(null);
  if (!userCache.has(id)) {
    const promise = fetch(`${WP_API_BASE}/users/${id}?_fields=id,name,slug`)
      .then((res) => (res.ok ? res.json() : null))
      .catch(() => null);
    userCache.set(id, promise);
  }
  return userCache.get(id);
}

// Batched versions of getMediaById/getUserById: one request for a whole list
// of posts' featured images (or authors) instead of one per post, which,
// chained across a 10-post page, made listing pages slow. Shares mediaCache/
// userCache with the singular lookups above, so either path fills the other's
// cache.
export async function getMediaByIds(ids) {
  const uniqueIds = [...new Set((ids || []).filter(Boolean))];
  const missing = uniqueIds.filter((id) => !mediaCache.has(id));
  if (missing.length > 0) {
    const promise = fetch(`${WP_API_BASE}/media?include=${missing.join(",")}&_fields=id,source_url,media_details`)
      .then((res) => (res.ok ? res.json() : []))
      .catch(() => []);
    missing.forEach((id) => mediaCache.set(id, promise.then((list) => list.find((m) => m.id === id) ?? null)));
  }
  const entries = await Promise.all(uniqueIds.map(async (id) => [id, await mediaCache.get(id)]));
  return new Map(entries);
}

export async function getUserByIds(ids) {
  const uniqueIds = [...new Set((ids || []).filter(Boolean))];
  const missing = uniqueIds.filter((id) => !userCache.has(id));
  if (missing.length > 0) {
    const promise = fetch(`${WP_API_BASE}/users?include=${missing.join(",")}&_fields=id,name,slug`)
      .then((res) => (res.ok ? res.json() : []))
      .catch(() => []);
    missing.forEach((id) => userCache.set(id, promise.then((list) => list.find((u) => u.id === id) ?? null)));
  }
  const entries = await Promise.all(uniqueIds.map(async (id) => [id, await userCache.get(id)]));
  return new Map(entries);
}

// Annotates a page of posts with their featured-image URL and author name/
// slug in two requests total (one media batch, one user batch), replacing
// the per-post getMediaById/getUserById loop every listing page used to run.
export async function attachPostExtras(posts, signal) {
  const [mediaMap, userMap] = await Promise.all([
    getMediaByIds(posts.map((p) => p.featured_media)),
    getUserByIds(posts.map((p) => p.author)),
  ]);
  if (signal?.aborted) throw new DOMException("Aborted", "AbortError");
  return posts.map((post) => {
    const author = userMap.get(post.author);
    return {
      ...post,
      imageUrl: featuredImageUrl(mediaMap.get(post.featured_media)),
      authorName: author?.name || "",
      authorSlug: author?.slug || "",
    };
  });
}

const userBySlugCache = new Map();

// For an internal author-archive page (/author/:slug): resolves the WP user
// record (id, name, description) by their author-page slug.
export function getUserBySlug(slug) {
  if (!userBySlugCache.has(slug)) {
    const promise = (async () => {
      const url = `${WP_API_BASE}/users?slug=${encodeURIComponent(slug)}&_fields=id,name,description,link`;
      const res = await fetch(url);
      if (!res.ok) throw new Error(`Request failed: ${res.status} ${res.statusText}`);
      const [user] = await res.json();
      if (!user) throw new Error(`User not found: ${slug}`);
      return user;
    })().catch((error) => {
      userBySlugCache.delete(slug);
      throw error;
    });
    userBySlugCache.set(slug, promise);
  }
  return userBySlugCache.get(slug);
}

// { posts, totalPages }. Not cached, same as getPostsByCategory: pagination
// (and the month filter) means a different request each time.
export async function getPostsByAuthor(authorId, { page = 1, perPage = 10, after, before, signal } = {}) {
  const params = new URLSearchParams({
    author: String(authorId),
    page: String(page),
    per_page: String(perPage),
    _fields: "id,slug,title,excerpt,date,author,featured_media",
  });
  if (after) params.set("after", after);
  if (before) params.set("before", before);
  const res = await fetch(`${WP_API_BASE}/posts?${params}`, { signal });
  if (!res.ok) throw new Error(`Request failed: ${res.status} ${res.statusText}`);
  const posts = await res.json();
  const totalPages = Number(res.headers.get("X-WP-TotalPages")) || 1;
  return { posts, totalPages };
}

// Same client-side grouping as getCategoryArchive, but scoped to one author.
export async function getAuthorArchive(authorId, { signal } = {}) {
  const params = new URLSearchParams({
    author: String(authorId),
    per_page: "100",
    _fields: "date",
  });
  const res = await fetch(`${WP_API_BASE}/posts?${params}`, { signal });
  if (!res.ok) throw new Error(`Request failed: ${res.status} ${res.statusText}`);
  const posts = await res.json();

  const counts = new Map(); // "YYYY-MM" -> count
  for (const post of posts) {
    const ym = post.date.slice(0, 7);
    counts.set(ym, (counts.get(ym) || 0) + 1);
  }
  return [...counts.entries()]
    .sort(([a], [b]) => (a < b ? 1 : -1))
    .map(([ym, count]) => ({ ym, count }));
}

// Prefers the theme's own "large" blog-thumbnail crop (1170x650) when WP made
// one, falling back to the media's original size.
export function featuredImageUrl(media, sizeKey = "kava-thumb-l") {
  if (!media) return "";
  return media.media_details?.sizes?.[sizeKey]?.source_url || media.source_url || "";
}

// Post titles/excerpts carry numeric HTML entities (emoji) and, for
// excerpts, a wrapping <p>; decoding through the DOM handles both at once.
export function decodeHtml(html) {
  return new DOMParser().parseFromString(html, "text/html").documentElement.textContent || "";
}

// Sitewide search, mirroring the live site's own search box: WP's /search
// endpoint already spans both blog posts and WooCommerce products (a
// "product" post type) in one relevance-ranked, paginated query — matching
// the mixed results the live site's search page shows.
export async function searchSite({ query, page = 1, perPage = 10, signal } = {}) {
  const params = new URLSearchParams({
    search: query,
    page: String(page),
    per_page: String(perPage),
    _fields: "id,title,url,type,subtype",
  });
  const res = await fetch(`${WP_API_BASE}/search?${params}`, { signal });
  if (!res.ok) throw new Error(`Request failed: ${res.status} ${res.statusText}`);
  const results = await res.json();
  const totalPages = Number(res.headers.get("X-WP-TotalPages")) || 1;
  return { results, totalPages };
}

// For a search result with subtype "post": full post fields for rendering
// the result card (excerpt, date, author, image).
export async function getPostById(id, signal) {
  const res = await fetch(`${WP_API_BASE}/posts/${id}?_fields=id,slug,title,excerpt,date,author,featured_media`, { signal });
  if (!res.ok) return null;
  return res.json();
}

// Batched version of getPostById: one request for a whole page of search
// results instead of one per post (which, chained with each post's own
// media/author lookups, made paginating slow).
export async function getPostsByIds(ids, signal) {
  if (!ids || ids.length === 0) return [];
  const params = new URLSearchParams({
    include: ids.join(","),
    per_page: String(ids.length),
    _fields: "id,slug,title,excerpt,date,author,featured_media",
  });
  const res = await fetch(`${WP_API_BASE}/posts?${params}`, { signal });
  if (!res.ok) return [];
  return res.json();
}

// Search results also turn up WP's static "page" post type (Доставка, Оплата,
// the home page, ...) alongside blog posts and products — fetched the same
// batched way.
export async function getPagesByIds(ids, signal) {
  if (!ids || ids.length === 0) return [];
  const params = new URLSearchParams({
    include: ids.join(","),
    per_page: String(ids.length),
    _fields: "id,slug,title,content",
  });
  const res = await fetch(`${WP_API_BASE}/pages?${params}`, { signal });
  if (!res.ok) return [];
  return res.json();
}

// These pages are edited in WP but served at the app's own hand-built
// routes, not at /<slug>; everything else falls back to /<slug>.
const PAGE_ROUTES = {
  home: "/",
  dostavka: "/Dostavka",
  tseny: "/Tseny",
  oplata: "/Oplata",
  kontakty: "/kontakty",
  arenda: "/arenda",
};

export function pageInternalPath(slug) {
  return PAGE_ROUTES[slug] || `/${slug}`;
}
