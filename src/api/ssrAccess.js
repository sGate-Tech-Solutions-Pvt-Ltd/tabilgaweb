/*
 * Shared by woocommerce.js and wordpress.js: the SSR store accessor, loaded
 * only in the server build. `import.meta.env.SSR` is a compile-time constant
 * Vite replaces with `true`/`false` — the `false` branch (client build) is
 * dead code, so ssrContext.js (which imports node:async_hooks) never reaches
 * the browser bundle.
 */
export let getSsrStore = () => null;

if (import.meta.env.SSR) {
  const mod = await import("./ssrContext.js");
  getSsrStore = mod.getStore;
}
