/*
 * Blog (WordPress posts) on tabilga.kg: /charity/, /lotereya/ and their posts.
 * WordPress REST API: /wp-json/wp/v2/...
 */
import { getSsrStore } from "./ssrAccess.js";
import { ssrCachedFetch } from "./ssrFetch.js";

// Through the /wp-api proxy (vite.config.js in dev, worker/index.js in
// production), cached at the edge instead of hitting tabilga.kg directly.
// SSR bypasses this proxy — see ssrFetch.js.
const WP_BASE = "/wp-api";
const SSR_WP_BASE = "https://www.tabilga.kg/wp-json/wp/v2";
const SSR_WP_TTL_MS = 300_000; // mirrors worker/index.js's CACHE_TTL_SECONDS.wp

// window.location.origin in the browser; the request's own origin when
// rendering inside the Worker (there's no window there) — see ssrContext.js.
function getOrigin() {
  if (typeof window !== "undefined") return window.location.origin;
  const store = getSsrStore();
  if (!store) throw new Error("getOrigin(): no SSR store (call this only inside render(request))");
  return store.origin;
}

async function wp(path, params = {}, signal) {
  if (typeof window === "undefined") {
    const url = new URL(`${SSR_WP_BASE}${path}`);
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") url.searchParams.set(key, value);
    });
    const res = await ssrCachedFetch(url.toString(), { ttlMs: SSR_WP_TTL_MS, signal });
    return {
      data: await res.json(),
      total: Number(res.headers.get("X-WP-Total")) || 0,
      totalPages: Number(res.headers.get("X-WP-TotalPages")) || 1,
    };
  }

  const url = new URL(`${WP_BASE}${path}`, getOrigin());
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") url.searchParams.set(key, value);
  });
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error(`Request failed: ${res.status} ${res.statusText}`);
  return {
    data: await res.json(),
    total: Number(res.headers.get("X-WP-Total")) || 0,
    totalPages: Number(res.headers.get("X-WP-TotalPages")) || 1,
  };
}

// Fetched once per visit (the router needs them to tell /charity/ from a
// product URL). In the browser this is one promise for the whole tab
// (unchanged behavior); during SSR it's scoped to the current request's own
// store instead, since module state is shared by every in-flight request on
// the same Worker isolate — see ssrContext.js.
let clientCategoriesPromise = null;

/** Blog categories: [{ id, name, slug, count, link }] (empty ones left out) */
export function getPostCategories() {
  const store = getSsrStore();
  const load = () =>
    wp("/categories", { per_page: 100, hide_empty: true, _fields: "id,name,slug,count,link" }).then((r) => r.data);

  if (store) {
    const key = "postCategories";
    if (!store.cache.has(key)) {
      store.cache.set(key, load().catch((error) => {
        store.cache.delete(key);
        throw error;
      }));
    }
    return store.cache.get(key);
  }

  if (!clientCategoriesPromise) {
    clientCategoriesPromise = load().catch((error) => {
      clientCategoriesPromise = null; // allow a retry
      throw error;
    });
  }
  return clientCategoriesPromise;
}

const POST_FIELDS = "id,date,slug,link,title,excerpt,content,categories,_links,_embedded";

/**
 * A page of posts, newest first: { posts, total, totalPages }.
 * Each post carries _embedded.author[0].name and _embedded["wp:featuredmedia"][0].
 */
export async function getPosts({ category, search, page = 1, perPage = 10 }, signal) {
  const { data, total, totalPages } = await wp(
    "/posts",
    {
      categories: category,
      search,
      page,
      per_page: perPage,
      _embed: "author,wp:featuredmedia",
      _fields: POST_FIELDS,
    },
    signal,
  );
  return { posts: data, total, totalPages };
}

/** "Свежие записи": the 5 newest posts, titles and links only */
export async function getRecentPosts(signal) {
  const { data } = await wp("/posts", { per_page: 5, _fields: "id,slug,title,link" }, signal);
  return data;
}

/** One post by its slug (the last part of its tabilga.kg URL), or null */
export async function getPostBySlug(slug, signal) {
  const { data } = await wp(
    "/posts",
    { slug, _embed: "author,wp:featuredmedia", _fields: POST_FIELDS },
    signal,
  );
  return data[0] ?? null;
}

/** Is there a product with this slug? (WordPress REST API, ids only) */
export async function productExists(slug, signal) {
  const { data } = await wp("/product", { slug, _fields: "id" }, signal);
  return data.length > 0;
}

/* ---------- helpers for rendering ---------- */

// Same URLs as tabilga.kg: https://www.tabilga.kg/charity/ → /charity/
export function wpPath(link) {
  try {
    return new URL(link).pathname;
  } catch {
    return "/";
  }
}

export const postAuthor = (post) => post._embedded?.author?.[0]?.name ?? "";

// Featured image, at a size close to the live list (1170×650 crop) when there is one.
export function postImage(post) {
  const media = post._embedded?.["wp:featuredmedia"]?.[0];
  if (!media?.source_url) return null;
  const sizes = media.media_details?.sizes ?? {};
  const best = sizes["kava-thumb-l"] ?? sizes.large ?? sizes.medium_large ?? sizes.full;
  return { src: best?.source_url ?? media.source_url, alt: media.alt_text ?? "" };
}

// 17/01/2026, as on tabilga.kg
export function postDate(post) {
  const d = new Date(post.date);
  const pad = (n) => String(n).padStart(2, "0");
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;
}
