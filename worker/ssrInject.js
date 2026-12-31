/*
 * Splices src/entry-server.jsx's render() output into the static shell's
 * <div id="root">, and serializes its preloadedState for
 * src/entry-client.jsx to hydrate from without refetching. Mirrors
 * seoMeta.js's injectPageMeta (same HTMLRewriter mechanism) — both run on
 * the same response, in sequence, for a storefront GET.
 */
export function injectSsrHtml(response, { html, preloadedState }) {
  // < escaped so nothing in preloaded data (e.g. a product description
  // containing raw HTML) can close the <script> tag early.
  const stateJson = JSON.stringify(preloadedState).replace(/</g, "\\u003c");

  return new HTMLRewriter()
    .on("#root", {
      element(element) {
        element.setInnerContent(html, { html: true });
      },
    })
    .on("body", {
      element(element) {
        element.append(`<script>window.__PRELOADED_STATE__=${stateJson};</script>`, { html: true });
      },
    })
    .transform(response);
}
