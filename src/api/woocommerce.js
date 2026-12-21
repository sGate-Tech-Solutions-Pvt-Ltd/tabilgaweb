import { useEffect, useState } from "react";

const API_BASE = "https://www.tabilga.kg/wp-json/wc/store";

async function request(path, params = {}, signal) {
  const url = new URL(`${API_BASE}${path}`);
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null) url.searchParams.set(key, value);
  });

  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error(`Request failed: ${res.status} ${res.statusText}`);
  return res.json();
}

export const getProducts = (params, signal) => request("/products", params, signal);
export const getProductTags = (params, signal) =>
  request("/products/tags", params, signal);

/**
 * Fetches data on mount (and whenever `key` changes).
 * `fetcher` receives an AbortSignal so stale requests are cancelled.
 */
export function useApi(fetcher, key) {
  const [state, setState] = useState({ data: null, loading: true, error: null });

  useEffect(() => {
    const controller = new AbortController();

    fetcher(controller.signal)
      .then((data) => setState({ data, loading: false, error: null }))
      .catch((error) => {
        if (error.name !== "AbortError") setState({ data: null, loading: false, error });
      });

    return () => controller.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return state;
}

/* ---------- helpers for rendering Store API data ---------- */

// Product names come back with HTML entities (&#171; &#x1f697; ...)
export function decodeHtml(html = "") {
  const el = document.createElement("textarea");
  el.innerHTML = html;
  return el.value;
}

export function truncate(text, max = 45) {
  return text.length > max ? `${text.slice(0, max).trimEnd()}...` : text;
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

export function productLink(product) {
  return `/product-details?id=${product.id}`;
}
