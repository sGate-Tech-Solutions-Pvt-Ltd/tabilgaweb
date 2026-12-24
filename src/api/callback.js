/*
 * "Call Me Back" form (src/cart/ProductDetails.jsx). Both routes run on the
 * Worker in production and on a matching dev-server middleware locally (see
 * worker/gfCallback.js, worker/index.js, vite.config.js) — not on tabilga.kg
 * directly, so no CORS proxying is needed here.
 */

export async function getCaptchaChallenge(signal) {
  const res = await fetch("/callback-captcha", { signal });
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return res.json(); // { icon, token }
}

export async function submitCallback({ phone, product, captcha, token }, signal) {
  const res = await fetch("/callback-ajax", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ phone, product, captcha, token }),
    signal,
  });
  return res.json(); // { ok, error? }
}
