import { getSsrStore } from "./ssrAccess.js";

/*
 * A Map scoped to the current request during SSR — so concurrent Worker
 * requests on the same isolate don't share each other's in-flight promises —
 * or one shared Map for the whole browser tab otherwise. Same tradeoff
 * woocommerce.js's own once() makes, generalized here for src/api/wp.js's
 * several independent caches (one per cacheName).
 */
export function scopedCache(cacheName) {
  const store = getSsrStore();
  if (!store) return getClientCache(cacheName);
  const key = `scoped:${cacheName}`;
  if (!store.cache.has(key)) store.cache.set(key, new Map());
  return store.cache.get(key);
}

const clientCaches = new Map();
function getClientCache(cacheName) {
  if (!clientCaches.has(cacheName)) clientCaches.set(cacheName, new Map());
  return clientCaches.get(cacheName);
}

// Fetches (and remembers) `load()`'s result under `key`, in the named cache —
// repeat calls with the same key share one in-flight/resolved promise. A
// failure is not remembered, so the next call retries.
export function cachedPromise(cacheName, key, load) {
  const cache = scopedCache(cacheName);
  if (!cache.has(key)) {
    cache.set(key, load().catch((error) => {
      cache.delete(key);
      throw error;
    }));
  }
  return cache.get(key);
}
