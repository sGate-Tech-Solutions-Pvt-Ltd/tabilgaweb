import DOMPurify from "dompurify";

// See src/ssrStubs/sanitize.js for why the server needs its own sanitizer
// instead of DOMPurify: loaded only in the SSR build, same dance as
// src/api/ssrAccess.js.
let ssrSanitize = null;
if (import.meta.env.SSR) {
  const mod = await import("../ssrStubs/sanitize.js");
  ssrSanitize = mod.sanitizeHtml;
}

/*
 * Drop-in for DOMPurify.sanitize(html, options) across the content pages
 * that parse Elementor/WordPress HTML (AboutCompany, Arenda, Kontakty,
 * WpPage, CharityDetails, LotereyaDetails). `options` here uses the same
 * shape DOMPurify.sanitize's second argument does at those call sites in the
 * browser; server-side, ssrSanitize only looks at the two flags it actually
 * needs (allowIframe, from ADD_TAGS; allowSvg, from USE_PROFILES.svg) and
 * ignores the rest — "form" and "style" need no flag, as DOMPurify allows
 * both by default already (see ssrStubs/sanitize.js).
 */
export function sanitizeHtml(html, options) {
  if (ssrSanitize) {
    return ssrSanitize(html, {
      allowIframe: Boolean(options?.ADD_TAGS?.includes("iframe")),
      allowSvg: Boolean(options?.USE_PROFILES?.svg),
    });
  }
  return DOMPurify.sanitize(html, options);
}
