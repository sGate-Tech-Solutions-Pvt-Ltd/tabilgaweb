import { useEffect, useRef, useState } from "react";
import { getSsrStore } from "./ssrAccess.js";
import { ssrCachedFetch } from "./ssrFetch.js";

// Through the /store-api proxy (vite.config.js in dev, worker/index.js in
// production) rather than straight to tabilga.kg: GET reads there are cached
// at the edge (products rarely change minute-to-minute), so repeat visits
// don't re-hit the origin at all. SSR bypasses this proxy — see ssrFetch.js.
const API_BASE = "/store-api";
const SSR_STORE_API_BASE = "https://www.tabilga.kg/wp-json/wc/store";
const SSR_PRODUCTS_TTL_MS = 60_000; // mirrors worker/index.js's CACHE_TTL_SECONDS.products

// window.location.origin in the browser; the request's own origin when
// rendering inside the Worker (there's no window there) — see ssrContext.js.
function getOrigin() {
  if (typeof window !== "undefined") return window.location.origin;
  const store = getSsrStore();
  if (!store) throw new Error("getOrigin(): no SSR store (call this only inside render(request))");
  return store.origin;
}

/*
 * Flattens nested params the way WordPress (PHP) reads them:
 * { attributes: [{ attribute: "pa_x", term_id: [1, 2] }] }
 *   → attributes[0][attribute]=pa_x&attributes[0][term_id][0]=1&attributes[0][term_id][1]=2
 */
function appendParams(searchParams, value, key) {
  if (value === undefined || value === null || value === "") return;
  if (Array.isArray(value)) {
    value.forEach((v, i) => appendParams(searchParams, v, `${key}[${i}]`));
  } else if (typeof value === "object") {
    Object.entries(value).forEach(([k, v]) => appendParams(searchParams, v, `${key}[${k}]`));
  } else {
    searchParams.append(key, value);
  }
}

async function fetchJson(path, params = {}, signal) {
  if (typeof window === "undefined") {
    const url = new URL(`${SSR_STORE_API_BASE}${path}`);
    Object.entries(params).forEach(([key, value]) => appendParams(url.searchParams, value, key));
    const res = await ssrCachedFetch(url.toString(), { ttlMs: SSR_PRODUCTS_TTL_MS, signal });
    return { data: await res.json(), headers: res.headers };
  }

  const url = new URL(`${API_BASE}${path}`, getOrigin());
  Object.entries(params).forEach(([key, value]) => appendParams(url.searchParams, value, key));

  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error(`Request failed: ${res.status} ${res.statusText}`);
  return { data: await res.json(), headers: res.headers };
}

async function request(path, params, signal) {
  return (await fetchJson(path, params, signal)).data;
}

export const getProducts = (params, signal) => request("/products", params, signal);

export const getProductsByTag = (tagId, params = {}, signal) =>
  request("/products", { ...params, tag: tagId }, signal);

/**
 * One product: /products/{id}
 * { id, name, description (HTML), short_description, price_html, prices,
 *   images: [{ src, thumbnail, srcset, alt }], categories: [{ id, name, slug, link }],
 *   tags, average_rating, review_count, on_sale, is_in_stock, permalink }
 */
export const getProduct = (id, signal) => request(`/products/${id}`, {}, signal);

// Batched: one request for a whole page of search results instead of one per product.
export const getProductsByIds = (ids, signal) =>
  ids && ids.length ? request("/products", { include: ids }, signal) : Promise.resolve([]);

// Same product by slug: /products?slug=... returns an array
export async function getProductBySlug(slug, signal) {
  if (typeof window === "undefined") {
    const url = new URL("https://www.tabilga.kg/wp-json/wp/v2/product");
    url.searchParams.set("slug", slug);
    url.searchParams.set("_fields", "id");
    const res = await ssrCachedFetch(url.toString(), { ttlMs: SSR_PRODUCTS_TTL_MS, signal });
    const [found] = await res.json();
    if (!found) throw new Error("Product not found");
    return getProduct(found.id, signal);
  }

  const url = new URL("/wp-api/product", getOrigin());
  url.searchParams.set("slug", slug);
  url.searchParams.set("_fields", "id");
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const [found] = await res.json();
  if (!found) throw new Error("Product not found");
  return getProduct(found.id, signal);
}

/**
 * Products plus paging info (X-WP-Total / X-WP-TotalPages headers).
 * Useful params: category, page, per_page, orderby, order,
 * min_price / max_price (in minor units, i.e. сом × 100),
 * attributes: [{ attribute: "pa_fridges_brand", term_id: [..], operator: "in" }]
 */
export async function getProductsPage(params, signal) {
  const { data, headers } = await fetchJson("/products", params, signal);
  return {
    products: data,
    total: Number(headers.get("X-WP-Total")) || data.length,
    totalPages: Number(headers.get("X-WP-TotalPages")) || 1,
  };
}

/*
 * Random products that are on sale and in stock, as tabilga.kg's home page
 * draws them (WooCommerce "orderby rand" over all ~10 000 discounted
 * products, any age). The Store API has no random order, so: read the total,
 * then fetch one contiguous page starting at an offset — a single request
 * instead of one per pick. `spare` extra picks (within that window) cover
 * duplicates the caller filters out.
 *
 * The offset is time-bucketed, not `Math.random()`: a truly random offset
 * makes every call's URL unique, which defeats the edge cache (worker/
 * index.js) outright — no two requests would ever share a cache key, so
 * every single visitor would pay tabilga.kg's full latency every time. A
 * 60-second bucket (matching the edge cache's product TTL) means everyone
 * within that window shares one cached response, while the picks still
 * rotate every minute — the same trade-off tabilga.kg's own cached random
 * block already makes.
 */
export async function getRandomOnSale(count, signal, spare = 4) {
  const base = { on_sale: true, stock_status: ["instock"], orderby: "date", order: "desc" };
  const { total } = await getProductsPage({ ...base, per_page: 1 }, signal);
  if (total === 0) return [];

  const want = Math.min(total, count + spare);
  const bucket = Math.floor(Date.now() / 60_000);
  const offset = bucket % (total - want + 1);
  return getProducts({ ...base, per_page: want, offset }, signal);
}

/**
 * /products/collection-data: price range and per-term counts for a product set.
 * taxonomies → attribute_counts: [{ term: <term id>, count }]
 * withPrice → price_range: { min_price, max_price, currency_minor_unit, ... }
 * withStock → stock_status_counts: [{ status, count }]
 * Keep taxonomies short (one product type): ~100 of them in one URL get a 414.
 */
export function getCollectionData(
  { category, tag, taxonomies = [], withPrice = false, withStock = false },
  signal,
) {
  return request(
    "/products/collection-data",
    {
      category,
      tag,
      calculate_price_range: withPrice || undefined,
      calculate_stock_status_counts: withStock || undefined,
      calculate_attribute_counts: taxonomies.map((taxonomy) => ({ taxonomy, query_type: "or" })),
    },
    signal,
  );
}

// The Store API caps per_page at 100: read page 1 to learn how many pages
// there are, then fetch the rest concurrently instead of one at a time.
async function getAllPages(path, signal) {
  const { data: first, headers } = await fetchJson(path, { per_page: 100, page: 1 }, signal);
  const totalPages = Number(headers.get("X-WP-TotalPages")) || 1;
  if (totalPages <= 1) return first;

  const rest = await Promise.all(
    Array.from({ length: totalPages - 1 }, (_, i) => request(path, { per_page: 100, page: i + 2 }, signal)),
  );
  return [first, ...rest].flat();
}

/*
 * Data that never changes during a visit is fetched once and shared
 * (header menu, home grid and category page all need the category list).
 * In the browser this is one Map for the whole tab (unchanged behavior).
 * During SSR, module state is shared by every in-flight request on the same
 * Worker isolate, so it uses the current request's own store instead — see
 * ssrContext.js.
 */
const clientCache = new Map();
function once(key, load) {
  const store = getSsrStore();
  const cache = store ? store.cache : clientCache;
  if (!cache.has(key)) {
    cache.set(key, load().catch((error) => {
      cache.delete(key); // allow a retry after a failure
      throw error;
    }));
  }
  return cache.get(key);
}

// Categories carry an `image` object ({ src, thumbnail, alt, ... }).
// Note: the API ignores ?parent=, so filter children with categoryChildren().
export const getAllCategories = () => once("categories", () => getAllPages("/products/categories"));

// { id, name, taxonomy: "pa_fridges_brand", type, order, has_archives, count }
export const getAttributes = () => once("attributes", () => request("/products/attributes"));

// { id, name, slug, description, parent, count }
export const getAttributeTerms = (attributeId) =>
  once(`terms:${attributeId}`, () => getAllPages(`/products/attributes/${attributeId}/terms`));

export function useCategories() {
  return useApi(getAllCategories, "categories").data;
}

export function categoryChildren(categories, parentId) {
  return (categories || []).filter((c) => c.parent === parentId);
}

// Parent chain, root first: [root, ..., category]
export function categoryTrail(categories, category) {
  const byId = new Map((categories || []).map((c) => [c.id, c]));
  const trail = [];
  for (let c = category; c; c = byId.get(c.parent)) trail.unshift(c);
  return trail;
}

/*
 * Finds a category by (part of) its name, e.g. "микроволнов".
 * Several categories can share a name, so the one with most products wins.
 */
export function findCategoryByName(categories, text) {
  const needle = text.toLowerCase();
  return (categories || [])
    .filter((c) => decodeHtml(c.name).toLowerCase().includes(needle))
    .sort((a, b) => b.count - a.count)[0] ?? null;
}

/*
 * Same URLs as tabilga.kg: the category's WordPress permalink path,
 * e.g. https://www.tabilga.kg/stiralnyye-mashiny/ → /stiralnyye-mashiny/
 * Categories from /products/categories carry `permalink`, the ones inside
 * a product carry `link`. Without either, fall back to /category/:id.
 */
export function categoryPath(category) {
  const url = category?.permalink || category?.link;
  if (!url) return null;
  try {
    return new URL(url).pathname;
  } catch {
    return null;
  }
}

export const categoryLink = (category) => categoryPath(category) ?? `/category/${category.id}`;

// "/Stiralnyye-Mashiny" and "/stiralnyye-mashiny/" → "/stiralnyye-mashiny/"
const normalizePath = (path) => `/${decodeURIComponent(path).toLowerCase().replace(/^\/+|\/+$/g, "")}/`;

// The category whose tabilga.kg URL is this path (for the catch-all route).
export function findCategoryByPath(categories, path) {
  const wanted = normalizePath(path);
  return (categories || []).find((c) => {
    const p = categoryPath(c);
    return p && normalizePath(p) === wanted;
  }) ?? null;
}

// Product list for a tag: /products?tag=ID (same page component as categories)
// (/tag/:slug is now the blog tag page, so product tags use /product-tag/:id)
export const tagPageLink = (tag) => `/product-tag/${tag.id}`;

// Store API prices are integers in minor units (currency_minor_unit, 2 → сом × 100).
export const fromMinor = (value, minorUnit = 2) => Number(value) / 10 ** minorUnit;
export const toMinor = (value, minorUnit = 2) => Math.round(Number(value) * 10 ** minorUnit);

// Tags: { id, name, slug, description, parent, count }. No image, no permalink.
export const getAllTags = () => once("tags", () => getAllPages("/products/tags"));

// WooCommerce's default tag archive URL (slug comes back percent-encoded).
export function tagLink(tag) {
  return `https://www.tabilga.kg/product-tag/${tag.slug}/`;
}

// Set by src/entry-client.jsx from window.__PRELOADED_STATE__ before the
// first hydrate — see useApi() below.
let clientPreload = null;
export function setClientPreload(data) {
  clientPreload = data;
}

/**
 * Fetches data on mount (and whenever `key` changes).
 * `fetcher` receives an AbortSignal so stale requests are cancelled.
 * Pass `key = null` to wait (e.g. until the data the request depends on is loaded).
 *
 * SSR: when rendering inside the Worker (src/entry-server.jsx), a cache miss
 * for `key` kicks off `fetcher()` immediately (during render, not in an
 * effect — effects never run server-side) and records it on the request's
 * store so entry-server.jsx can await it and render again with the result.
 * Client: the first hydrate reads the same resolved values out of
 * window.__PRELOADED_STATE__ (seeded via setClientPreload above) instead of
 * refetching data the server already fetched; every later mount/key change
 * fetches normally, same as before this existed.
 */
export function useApi(fetcher, key) {
  const store = getSsrStore();

  const [state, setState] = useState(() => {
    if (key == null) return { data: null, loading: true, error: null };
    if (store) {
      const preloaded = store.preload.get(key);
      if (preloaded !== undefined) return { data: preloaded, loading: false, error: null };
    } else if (clientPreload && Object.prototype.hasOwnProperty.call(clientPreload, key)) {
      const data = clientPreload[key];
      delete clientPreload[key]; // one-time use: later mounts of this key fetch fresh, as before
      return { data, loading: false, error: null };
    }
    return { data: null, loading: true, error: null };
  });

  // Only true for the very first client render when it started from preloaded
  // data; used below to skip that one redundant effect-fetch after hydrate.
  const hydratedRef = useRef(!store && state.loading === false);

  if (store && key != null && !store.preload.has(key) && !store.inFlight.has(key)) {
    store.inFlight.add(key);
    // Same calling convention as the client effect below (fetcher(signal)) —
    // some fetchers (e.g. Home.jsx's liveOr) read .aborted off it unconditionally.
    store.pending.push(
      fetcher(new AbortController().signal).then(
        (data) => { store.preload.set(key, data); },
        // Swallowed: component keeps showing "loading" this render; client
        // retries on hydrate. Recorded in store.debug (temporary SSR
        // diagnostics — worker/ssrInject.js surfaces this as an HTML
        // comment so a production-only failure is visible via view-source
        // without needing Cloudflare log access) so a silent failure here
        // isn't invisible.
        (error) => { (store.debug ||= []).push(`${key}: ${error?.stack || error?.message || error}`); },
      ),
    );
  }

  useEffect(() => {
    if (key === null) return undefined;
    if (hydratedRef.current) {
      hydratedRef.current = false; // only skip the run right after hydration
      return undefined;
    }
    const controller = new AbortController();
    // keep the previous data visible while the next request runs
    setState((s) => ({ ...s, loading: true, error: null }));

    fetcher(controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) setState({ data, loading: false, error: null });
      })
      .catch((error) => {
        if (!controller.signal.aborted) setState({ data: null, loading: false, error });
      });

    return () => controller.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return state;
}

/* ---------- helpers for rendering Store API data ---------- */

const NAMED_ENTITIES = {
  amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ",
  laquo: "\u00AB", raquo: "\u00BB", mdash: "\u2014", ndash: "\u2013", hellip: "\u2026",
};

// Product names come back with HTML entities (&#171; &#x1f697; ...). No DOM
// server-side (Worker, not a browser) to decode them the easy way, so that
// path covers the entities tabilga.kg's content actually uses (same list as
// worker/seoMeta.js's decodeEntities, kept in sync with it by hand).
export function decodeHtml(html = "") {
  if (typeof document !== "undefined") {
    const el = document.createElement("textarea");
    el.innerHTML = html;
    return el.value;
  }
  return html
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(Number(dec)))
    .replace(/&([a-z]+);/gi, (match, name) => NAMED_ENTITIES[name.toLowerCase()] ?? match);
}

export function truncate(text, max = 45) {
  return text.length > max ? `${text.slice(0, max).trimEnd()}...` : text;
}

// By words, as WordPress' wp_trim_words: "… один из двух новых Changan..." (10 words)
export function truncateWords(text, max = 10) {
  const words = text.trim().split(/\s+/);
  return words.length > max ? `${words.slice(0, max).join(" ")}...` : text;
}

// price_html is WooCommerce's own rendered price (incl. sale + range);
// <del> is already styled as a block, so drop the <br>.
export function priceHtml(product) {
  return (product.price_html || "").replace(/<br\s*\/?>/gi, " ");
}

export function productBadge(product) {
  if (!product.is_in_stock) return "Распродано";
  if (product.on_sale) return "Скидка";
  return null;
}

// Same URL as on tabilga.kg: the permalink path, e.g. /kuhonnyj-garnitur-gabrijella-new/
export function productLink(product) {
  try {
    if (product.permalink) return new URL(product.permalink).pathname;
  } catch {
    /* fall through */
  }
  return `/product-details?id=${product.id}`;
}

// Deterministic PRNG so the shuffle is stable within a day but changes
// the next day — mirrors how the live site's "most popular" sort
// reshuffles ties (total_sales is 0 for almost every product) as the
// catalog changes from one day to the next.
function seededRandom(seed) {
  let t = seed;
  return function () {
    t = (t + 0x6d2b79f5) | 0;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

export function dailySeed() {
  const d = new Date();
  return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
}

export function shuffleWithSeed(array, seed) {
  const rand = seededRandom(seed);
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
