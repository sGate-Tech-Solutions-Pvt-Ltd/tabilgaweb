/*
 * Which of src/App.jsx's routes a request is, as far as worker/index.js
 * needs to know: whether to fully server-render the page (src/entry-server.jsx)
 * or keep the existing behavior (static shell + seoMeta.js's title/OG
 * injection only) for routes with no SEO value or that carry per-visitor
 * session state (cart, checkout, login, forgot-password, search, blog-search
 * — none of those were audited for server-side rendering). Reuses seoMeta.js's
 * own slug-resolution helpers so the two classifications can't drift apart on
 * what a given path actually is.
 */
import { findCategoryByPath, findBySlug } from "./seoMeta.js";

const NOT_RENDERED_SINGLE_SEGMENT = new Set([
  "checkout", "cart", "login", "forgot-password", "blog-search",
]);

const STATIC_CONTENT_SINGLE_SEGMENT = new Set([
  "dostavka", "tseny", "oplata", "kontakty", "arenda", "lotereya", "charity", "о-компании",
]);

export async function resolveStorefrontKind(pathname, searchParams, cachedJson) {
  if (searchParams.has("s")) return "other"; // search

  const segments = pathname.split("/").filter(Boolean).map(decodeURIComponent);

  if (segments.length === 0) return "home";
  if (segments[0] === "page" && segments[1]) return "home"; // /page/:n

  if (segments.length === 1) {
    const slug = segments[0].toLowerCase();
    if (NOT_RENDERED_SINGLE_SEGMENT.has(slug)) return "other";
    if (STATIC_CONTENT_SINGLE_SEGMENT.has(slug)) return "static";
  }

  if (segments[0] === "author" && segments[1]) return "author";
  if (segments[0] === "tag" && segments[1]) return "tag";
  if (["category", "product-tag", "catalog"].includes(segments[0])) return "other"; // internal id-based links

  if (segments.length === 2 && /^\d{4}$/.test(segments[0]) && /^\d{1,2}$/.test(segments[1])) {
    const month = Number(segments[1]);
    if (month >= 1 && month <= 12) return "month-archive";
  }

  const category = await findCategoryByPath(pathname, cachedJson);
  if (category) return "category";

  if (segments.length !== 1) return "other";

  const slug = segments[0];

  const productRef = await findBySlug("product", slug, "id", cachedJson);
  if (productRef) return "product";

  const post = await findBySlug("posts", slug, "id", cachedJson);
  if (post) return "post";

  const blogCategory = await findBySlug("categories", slug, "id", cachedJson);
  if (blogCategory) return "blog-category";

  return "other"; // not found
}
