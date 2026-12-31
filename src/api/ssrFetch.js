/*
 * Server-side counterpart to the /store-api and /wp-api proxies (vite.config.js
 * in dev, worker/index.js in production): those exist so the *browser* can
 * reach tabilga.kg without hitting CORS, by going through the Worker's own
 * public hostname. During SSR, that indirection is actively harmful — a
 * Worker fetching its own public hostname mid-request returns a 404 in real
 * deployment (confirmed: works fine against `wrangler dev`'s local
 * simulation, which is why this only ever showed up in production), even
 * though the same route works perfectly when a real external client calls
 * it. So SSR callers fetch tabilga.kg directly instead, and use the same
 * stale-while-revalidate Cache API pattern worker/index.js's cachedProxy
 * uses, to keep the edge-cache benefit (these calls are otherwise the
 * slowest part of any server-rendered page).
 */
import { getSsrStore } from "./ssrAccess.js";

// How long an entry physically stays in the edge cache, regardless of
// ttlMs (its "fresh" window) — mirrors worker/index.js's
// STALE_STORAGE_TTL_SECONDS, so a visitor arriving after ttlMs has passed
// still gets served instantly from the stale copy while a fresh fetch runs.
const STALE_STORAGE_SECONDS = 3600;

async function refresh(targetUrl, ttlMs, cache, cacheKey, signal) {
  const res = await fetch(targetUrl, { signal });
  if (!res.ok) throw new Error(`Request failed: ${res.status} ${res.statusText}`);
  const buffer = await res.arrayBuffer();
  const headers = new Headers(res.headers);
  headers.set("Cache-Control", `public, max-age=${STALE_STORAGE_SECONDS}`);
  headers.set("X-Fresh-Until", String(Date.now() + ttlMs));
  const toCache = new Response(buffer, { status: res.status, headers });
  await cache.put(cacheKey, toCache.clone());
  return toCache;
}

// Temporary cache hit/miss diagnostics (see entry-server.jsx / X-Debug-Timing
// in worker/index.js) — logs which targetUrl each miss/stale was for, since
// category/product pages stayed consistently slow even on repeat requests
// after the stale-while-revalidate fix, unlike the home page. Remove once
// diagnosed.
function logCache(label, targetUrl) {
  const store = getSsrStore();
  if (!store) return;
  (store.cacheLog ||= []).push(`${label}:${targetUrl}`);
}

export async function ssrCachedFetch(targetUrl, { ttlMs, signal } = {}) {
  const cache = caches.default;
  const cacheKey = new Request(targetUrl, { method: "GET" });
  const cached = await cache.match(cacheKey);

  if (cached) {
    const freshUntil = Number(cached.headers.get("X-Fresh-Until")) || 0;
    if (Date.now() > freshUntil) {
      // Stale, not missing: return it immediately (as cachedProxy does) and
      // refresh in the background — blocking here instead, as an earlier
      // version of this function did, meant almost every request paid a
      // live tabilga.kg round trip (TTLs are 60–300s; with sparse traffic
      // nearly every visit lands outside that window), which is what made
      // every SSR'd page slow in production.
      logCache("stale", targetUrl);
      const ctx = getSsrStore()?.ctx;
      const reload = refresh(targetUrl, ttlMs, cache, cacheKey, signal).catch(() => {});
      if (ctx) ctx.waitUntil(reload);
    } else {
      logCache("hit", targetUrl);
    }
    return cached;
  }

  // No entry at all yet (first-ever request for this URL): nothing to serve
  // stale, so this one has to wait on the real fetch.
  logCache("miss", targetUrl);
  return refresh(targetUrl, ttlMs, cache, cacheKey, signal);
}
