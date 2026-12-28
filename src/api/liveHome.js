import { getProducts } from "./woocommerce.js";

/*
 * The products tabilga.kg's home page shows right now, block by block.
 * Two blocks there are partly random (WooCommerce "orderby rand", cached by
 * the site for a while), so to show the same products we read them from the
 * live page itself: every product item carries data-product-id="…", in order.
 *
 * The HTML comes through our own /live-home proxy (vite.config.js), as the
 * browser may not read tabilga.kg's HTML directly. VITE_LIVE_HOME_URL can
 * point elsewhere in production.
 */
const LIVE_HOME_URL = import.meta.env?.VITE_LIVE_HOME_URL ?? "/live-home";

// Block = the text between its heading and the next block's heading.
const BLOCKS = {
  newProducts: ["Новые товары в Бишкеке", "Самые продаваемые"],
  bestSellers: ["Самые продаваемые", "Срочная Доставка"],
};

export function parseLiveHome(html) {
  const result = {};
  for (const [name, [from, to]] of Object.entries(BLOCKS)) {
    const start = html.indexOf(from);
    const end = start < 0 ? -1 : html.indexOf(to, start);
    const block = start < 0 ? "" : html.slice(start, end > start ? end : undefined);
    result[name] = [...block.matchAll(/data-product-id="(\d+)"/g)].map((m) => Number(m[1]));
  }
  return result;
}

// One fetch of the live page shared by both home sections (kept 1 minute).
let cached = null;
export function getLiveHomeIds() {
  if (!cached || Date.now() - cached.at > 60_000) {
    // AbortSignal.timeout: a stalled connection would otherwise leave this
    // fetch pending forever (plain fetch has no timeout of its own), hanging
    // every caller that awaits it (Home.jsx's liveOr has its own timeout too,
    // but aborting here also lets a retry start instead of leaving a dead
    // request running in the background indefinitely).
    const promise = fetch(LIVE_HOME_URL, { headers: { Accept: "text/html" }, signal: AbortSignal.timeout(8000) })
      .then((res) => {
        if (!res.ok) throw new Error(`live home: ${res.status}`);
        return res.text();
      })
      .then(parseLiveHome)
      .catch((error) => {
        cached = null; // allow a retry
        throw error;
      });
    cached = { at: Date.now(), promise };
  }
  return cached.promise;
}

/** Products by id, in the given order (ids may repeat: both side columns show the same two). */
export async function getProductsByIds(ids, signal) {
  const unique = [...new Set(ids)];
  if (unique.length === 0) return [];
  const products = await getProducts({ include: unique.join(","), per_page: unique.length }, signal);
  const byId = new Map(products.map((p) => [p.id, p]));
  return ids.map((id) => byId.get(id)).filter(Boolean);
}
