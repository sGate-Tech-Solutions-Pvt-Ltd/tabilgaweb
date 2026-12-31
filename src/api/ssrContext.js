/*
 * Per-request state for server-side rendering (src/entry-server.jsx), read by
 * src/api/woocommerce.js and src/api/wordpress.js so the same fetch/cache
 * code paths work in the browser and in the Worker. Only entry-server.jsx
 * imports this directly — everywhere else reaches it through getSsrStore()
 * (itself dynamically imported behind `import.meta.env.SSR`), so this never
 * ends up in the client bundle (node:async_hooks has no browser equivalent).
 *
 * AsyncLocalStorage (not a plain module-level variable) because a Worker
 * isolate can interleave multiple in-flight requests on one JS thread: a
 * shared mutable cache would leak one visitor's in-progress render into
 * another's. Each request gets its own store for the lifetime of its
 * runWithStore() call.
 */
import { AsyncLocalStorage } from "node:async_hooks";

const storage = new AsyncLocalStorage();

export function getStore() {
  return storage.getStore() ?? null;
}

export function createStore(origin, ctx) {
  return {
    origin,
    ctx, // the Worker's ExecutionContext — ssrFetch.js uses ctx.waitUntil() to
    // refresh a stale edge-cache entry in the background, same as
    // worker/index.js's cachedProxy, instead of blocking the response on it
    cache: new Map(), // once()-style memoized promises (categories, attributes, tags, ...)
    preload: new Map(), // key -> resolved data, read by useApi() and serialized to the client
    inFlight: new Set(), // useApi() keys already being fetched this request
    pending: [], // promises started during the current render pass; reset each pass
  };
}

export function runWithStore(store, fn) {
  return storage.run(store, fn);
}
