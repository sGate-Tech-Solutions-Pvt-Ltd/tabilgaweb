import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import { DOMParser } from "./ssrStubs/domparser.js";
import App from "./App.jsx";
import { CartProvider } from "./cart/CartContext.jsx";
import { createStore, runWithStore } from "./api/ssrContext.js";

// Several content pages (AboutCompany, Arenda, Kontakty, WpPage,
// CharityDetails, and wp.js's decodeHtml) call `new DOMParser()` directly, as
// the real one is always available in a browser. There's no DOM in the
// Worker, so this file (only ever bundled into the SSR build, never
// entry-client.jsx) polyfills the global once at module load — a parser is
// stateless, so sharing it across concurrent requests on the same isolate is
// fine, unlike the per-request data in ssrContext.js.
globalThis.DOMParser = DOMParser;

// Cascading data (e.g. ProductDetails's category-breadcrumb lookup, which
// only knows which category to look up once the product itself has loaded)
// can need more than one fetch round before every useApi() call in the tree
// has real data. Each pass is cheap (no network itself, just React rendering)
// — this just bounds how many times we retry before rendering with whatever
// resolved in time.
const MAX_PASSES = 6;

/*
 * Renders the storefront for one request to an HTML string, server-side.
 * Called from worker/index.js for the storefront route kinds only (home,
 * category, product) — see that file for the routing split. Everything
 * useApi() touches during render is collected into `preloadedState`, which
 * the caller serializes into the page as window.__PRELOADED_STATE__ so
 * src/entry-client.jsx can hydrate without refetching the same data.
 */
export async function render(request, ctx) {
  const url = new URL(request.url);
  const store = createStore(url.origin, ctx);

  return runWithStore(store, async () => {
    const tree = (
      <StrictMode>
        <StaticRouter location={url.pathname + url.search}>
          <CartProvider>
            <App />
          </CartProvider>
        </StaticRouter>
      </StrictMode>
    );

    store.pending = [];
    let html = renderToString(tree);

    // Each iteration re-renders *after* awaiting, so the last resolved fetch
    // in a cascade (e.g. ProductDetails's breadcrumb lookup, which only
    // starts once the product itself has loaded) still makes it into `html`
    // — awaiting on the final allowed pass and then stopping without
    // re-rendering would otherwise throw that last result away.
    for (let pass = 0; pass < MAX_PASSES && store.pending.length > 0; pass++) {
      const pending = store.pending;
      store.pending = [];
      await Promise.allSettled(pending);
      html = renderToString(tree);
    }

    return {
      html,
      preloadedState: Object.fromEntries(store.preload),
      debug: store.debug,
      cacheLog: store.cacheLog,
    };
  });
}
