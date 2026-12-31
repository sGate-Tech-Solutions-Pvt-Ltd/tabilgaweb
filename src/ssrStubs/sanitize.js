/*
 * SSR stand-in for DOMPurify (src/api/sanitize.js dispatches here only when
 * rendering server-side — see that file for why). DOMPurify itself refuses
 * to run without a real browser DOM: it gates its whole sanitization path on
 * `document.implementation.createDocument` existing, which linkedom's
 * document does not provide, so DOMPurify.sanitize() silently returns the
 * input UNCHANGED (no sanitization at all) when backed by linkedom — too
 * dangerous to rely on. This is a smaller, deny-list sanitizer instead:
 * drops the specific dangerous constructs (script/object/embed/link/meta/base
 * tags, on* handlers, javascript: URLs) rather than DOMPurify's full
 * allow-list (verified against DOMPurify's own default tag list — "form" and
 * "style" are normally allowed, "iframe" and svg are not unless requested,
 * matching the allowIframe/allowSvg flags below). That's an appropriate bar
 * here — this only ever sanitizes tabilga.kg's own WordPress/Elementor
 * content, not arbitrary third-party input — but it is NOT a drop-in
 * DOMPurify replacement for untrusted input.
 */
import { parseHTML } from "linkedom";

const ALWAYS_STRIPPED = ["script", "object", "embed", "link", "meta", "base"];

function stripDangerousAttrs(element) {
  for (const attr of [...element.attributes]) {
    const name = attr.name.toLowerCase();
    if (name.startsWith("on")) {
      element.removeAttribute(attr.name);
      continue;
    }
    if ((name === "href" || name === "src" || name === "action" || name === "formaction") &&
      /^\s*javascript:/i.test(attr.value)) {
      element.removeAttribute(attr.name);
    }
  }
}

export function sanitizeHtml(html, { allowIframe = false, allowSvg = false } = {}) {
  const strip = new Set(ALWAYS_STRIPPED);
  if (!allowIframe) strip.add("iframe");
  if (!allowSvg) strip.add("svg");

  const { document } = parseHTML(`<div id="sanitize-root">${html}</div>`);
  const root = document.getElementById("sanitize-root");

  const walk = (node) => {
    for (const child of [...node.children]) {
      if (strip.has(child.tagName.toLowerCase())) {
        child.remove();
        continue;
      }
      stripDangerousAttrs(child);
      walk(child);
    }
  };
  walk(root);

  return root.innerHTML;
}
