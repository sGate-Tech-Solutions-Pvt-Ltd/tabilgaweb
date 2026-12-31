import { getProducts } from "./woocommerce.js";
import { getSsrStore } from "./ssrAccess.js";
import { ssrCachedFetch } from "./ssrFetch.js";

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

// During SSR, tabilga.kg is fetched directly rather than through our own
// /live-home proxy: a Worker fetching its own public hostname, mid-request,
// is unreliable in real deployment (confirmed: works fine against
// `wrangler dev`'s localhost, but on the deployed
// tabilgaweb.tabilga-com.workers.dev host this self-fetch never resolves,
// leaving the home page's product sections stuck on their loader — the
// browser path doesn't hit this, since the proxy indirection there exists
// only to dodge CORS, which a server-to-server fetch doesn't need anyway).
const TABILGA_HOME_URL = "https://www.tabilga.kg/";
const SSR_CACHE_TTL_MS = 60_000; // mirrors worker/index.js's CACHE_TTL_SECONDS.liveHome

function fetchLiveHome() {
  if (typeof window === "undefined") return fetchLiveHomeServer();
  // AbortSignal.timeout: a stalled connection would otherwise leave this
  // fetch pending forever (plain fetch has no timeout of its own), hanging
  // every caller that awaits it (Home.jsx's liveOr has its own timeout too,
  // but aborting here also lets a retry start instead of leaving a dead
  // request running in the background indefinitely).
  return fetch(LIVE_HOME_URL, { headers: { Accept: "text/html" }, signal: AbortSignal.timeout(8000) })
    .then((res) => {
      if (!res.ok) throw new Error(`live home: ${res.status}`);
      return res.text();
    })
    .then(parseLiveHome);
}

async function fetchLiveHomeServer() {
  const res = await ssrCachedFetch(TABILGA_HOME_URL, { ttlMs: SSR_CACHE_TTL_MS, signal: AbortSignal.timeout(8000) });
  return parseLiveHome(await res.text());
}

// One fetch of the live page shared by both home sections (kept 1 minute).
// In the browser this is one cache for the whole tab (unchanged behavior);
// during SSR it's scoped to the current request's own store instead, since
// module state is shared by every in-flight request on the same Worker
// isolate — see ssrContext.js.
let clientCached = null;
export function getLiveHomeIds() {
  const store = getSsrStore();

  if (store) {
    const key = "liveHomeIds";
    if (!store.cache.has(key)) {
      store.cache.set(key, fetchLiveHome().catch((error) => {
        store.cache.delete(key);
        throw error;
      }));
    }
    return store.cache.get(key);
  }

  if (!clientCached || Date.now() - clientCached.at > 60_000) {
    const promise = fetchLiveHome().catch((error) => {
      clientCached = null; // allow a retry
      throw error;
    });
    clientCached = { at: Date.now(), promise };
  }
  return clientCached.promise;
}

/** Products by id, in the given order (ids may repeat: both side columns show the same two). */
export async function getProductsByIds(ids, signal) {
  const unique = [...new Set(ids)];
  if (unique.length === 0) return [];
  const products = await getProducts({ include: unique.join(","), per_page: unique.length }, signal);
  const byId = new Map(products.map((p) => [p.id, p]));
  return ids.map((id) => byId.get(id)).filter(Boolean);
}
