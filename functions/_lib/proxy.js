/*
 * Shared proxy helper for Cloudflare Pages Functions (production equivalent
 * of the vite dev-server proxies in vite.config.js — see its comments for
 * why each of these routes exists). Forwards the few request headers the
 * WooCommerce Store API / classic checkout actually need, and forwards
 * Set-Cookie back (stripping Domain, since tabilga.kg's cookie domain isn't
 * valid for this site's own origin) so the browser keeps tabilga.kg's
 * WooCommerce session across calls to these routes.
 */

const FORWARD_REQUEST_HEADERS = [
  "content-type",
  "accept",
  "cookie",
  "x-wc-store-api-nonce",
  "x-requested-with",
];

export async function proxy(request, targetUrl, { method } = {}) {
  const requestMethod = method || request.method;
  const headers = new Headers();
  for (const name of FORWARD_REQUEST_HEADERS) {
    const value = request.headers.get(name);
    if (value) headers.set(name, value);
  }

  const init = { method: requestMethod, headers };
  if (requestMethod !== "GET" && requestMethod !== "HEAD") {
    init.body = await request.arrayBuffer();
  }

  const upstream = await fetch(targetUrl, init);
  return buildResponse(upstream);
}

function buildResponse(upstream) {
  const headers = new Headers();

  const contentType = upstream.headers.get("content-type");
  if (contentType) headers.set("content-type", contentType);

  const nonce = upstream.headers.get("x-wc-store-api-nonce");
  if (nonce) headers.set("x-wc-store-api-nonce", nonce);

  for (const [key, value] of upstream.headers.entries()) {
    if (key.toLowerCase() === "set-cookie") {
      headers.append("set-cookie", stripCookieDomain(value));
    }
  }

  return new Response(upstream.body, { status: upstream.status, headers });
}

function stripCookieDomain(cookie) {
  return cookie.replace(/;\s*[Dd]omain=[^;]+/, "");
}
