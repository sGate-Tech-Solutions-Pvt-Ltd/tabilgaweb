import { useEffect } from "react";

// Matches tabilga.kg's title pattern everywhere but the home page:
// "<Page Title> — Tabilga.kg" (live's title tag renders the em dash as &#8212;).
export const SITE_NAME = "Tabilga.kg";

function upsertMeta(attr, value, content) {
  let el = document.head.querySelector(`meta[${attr}="${value}"]`);
  if (!content) {
    el?.remove();
    return;
  }
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, value);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertCanonical(href) {
  let el = document.head.querySelector('link[rel="canonical"]');
  if (!href) {
    el?.remove();
    return;
  }
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

/*
 * Sets document.title + meta description/canonical/og tags for the current
 * page, matching what the live WordPress site renders for the same URL.
 * title: full title already including " — Tabilga.kg" where live has it
 * (pass raw content title; the suffix is added here unless `bare` is set).
 * description: live leaves this empty on every page type we checked
 * (products, categories, static pages) — pass one only where real text exists.
 * path: pathname for the canonical link, e.g. "/stulya-greit/". Defaults to
 * the current URL's own pathname (self-referencing canonical) when omitted.
 * og: optional { title, description, image, type } for richer sharing
 * (blog posts on live carry these; most other pages don't).
 */
export function usePageMeta({ title, description, path, og, bare = false } = {}) {
  useEffect(() => {
    if (!title) return;
    const fullTitle = bare ? title : `${title} — ${SITE_NAME}`;
    document.title = fullTitle;
    upsertMeta("name", "description", description || "");
    const url = `${window.location.origin}${path ?? window.location.pathname}`;
    upsertCanonical(url);
    upsertMeta("property", "og:title", og?.title ?? null);
    upsertMeta("property", "og:description", og?.description ?? null);
    upsertMeta("property", "og:image", og?.image ?? null);
    upsertMeta("property", "og:type", og?.type ?? null);
    upsertMeta("property", "og:url", url);

    return () => {
      document.title = SITE_NAME;
      upsertMeta("name", "description", "");
      upsertCanonical(null);
      upsertMeta("property", "og:title", null);
      upsertMeta("property", "og:description", null);
      upsertMeta("property", "og:image", null);
      upsertMeta("property", "og:type", null);
      upsertMeta("property", "og:url", null);
    };
  }, [title, description, path, og?.title, og?.description, og?.image, og?.type, bare]);
}
