/*
 * Production Worker entry (wrangler.toml: main). This deployment is a plain
 * Cloudflare Worker with static assets, not Cloudflare Pages, so the
 * Pages-only `functions/` folder convention does nothing here — this file is
 * what actually has to intercept the handful of routes src/api/checkout.js
 * and src/api/liveHome.js call, proxying them to tabilga.kg, and otherwise
 * fall back to serving the built SPA from the assets binding. Mirrors the
 * vite dev-server proxies in vite.config.js (see its comments for why each
 * route exists) and forwards Set-Cookie back (Domain stripped, since
 * tabilga.kg's cookie domain isn't valid for this Worker's own origin) so the
 * browser keeps tabilga.kg's WooCommerce session across calls to these routes.
 */

import { issueCaptchaChallenge, submitCallback } from "./gfCallback.js";

const STORE_API_PREFIX = "/store-api";

// Anti-bot signing key for the "Call Me Back" captcha challenge. Set a real
// one with `wrangler secret put CAPTCHA_SECRET` before shipping — this
// fallback is fine for local `wrangler dev` but must not be relied on in
// production (anyone who reads it can forge challenge answers).
const DEV_CAPTCHA_SECRET = "dev-only-insecure-secret-change-me";
const captchaSecret = (env) => env?.CAPTCHA_SECRET || DEV_CAPTCHA_SECRET;

const FORWARD_REQUEST_HEADERS = [
  "content-type",
  "accept",
  "cookie",
  "x-wc-store-api-nonce",
  "x-requested-with",
];

async function proxy(request, targetUrl) {
  const headers = new Headers();
  for (const name of FORWARD_REQUEST_HEADERS) {
    const value = request.headers.get(name);
    if (value) headers.set(name, value);
  }

  const init = { method: request.method, headers };
  if (request.method !== "GET" && request.method !== "HEAD") {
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

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/live-home" && request.method === "GET") {
      return proxy(request, "https://www.tabilga.kg/");
    }

    if (url.pathname === "/live-checkout" && request.method === "GET") {
      return proxy(request, "https://www.tabilga.kg/checkout/");
    }

    if (url.pathname === "/checkout-ajax" && request.method === "POST") {
      return proxy(request, "https://www.tabilga.kg/?wc-ajax=checkout");
    }

    if (url.pathname === "/callback-captcha" && request.method === "GET") {
      const challenge = await issueCaptchaChallenge(captchaSecret(env));
      return Response.json(challenge);
    }

    if (url.pathname === "/callback-ajax" && request.method === "POST") {
      const body = await request.json().catch(() => null);
      const result = await submitCallback(captchaSecret(env), body);
      return Response.json(result, { status: result.ok ? 200 : 400 });
    }

    if (url.pathname === STORE_API_PREFIX || url.pathname.startsWith(`${STORE_API_PREFIX}/`)) {
      const path = url.pathname.slice(STORE_API_PREFIX.length);
      return proxy(request, `https://www.tabilga.kg/wp-json/wc/store${path}${url.search}`);
    }

    return env.ASSETS.fetch(request);
  },
};
