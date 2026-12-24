/*
 * Shared logic for the "Call Me Back" form (src/cart/ProductDetails.jsx):
 * issuing a signed captcha challenge and, once it's answered correctly,
 * forwarding the submission to tabilga.kg's Gravity Forms form #1 (the
 * "ПЕРЕЗВОНИТЕ МНЕ" form, same one the live site's product pages use) —
 * same public, unauthenticated POST a real visitor's browser would make.
 *
 * Gravity Forms doesn't actually validate that form's captcha-looking field
 * (it's decorative markup copied from the separate Contact Form 7 image
 * captcha plugin, not a real Gravity Forms field type — confirmed by
 * submitting an arbitrary value and having it accepted), so the captcha
 * enforcement here is entirely our own: a signed, expiring challenge the
 * Worker issues and checks itself, before it ever forwards to Gravity Forms.
 *
 * Used by worker/index.js (production Worker) and vite.config.js (dev/
 * preview server middleware) so both run the identical logic.
 */

export const CAPTCHA_ICONS = ["heart", "flag", "key"];
const CHALLENGE_TTL_MS = 5 * 60 * 1000;

// A page confirmed to render Gravity Forms form #1. state_1 and the other
// hidden fields below were verified identical across different pages and
// over time (not session- or time-bound), so they're hardcoded rather than
// scraped per request.
const GF_TARGET_URL = "https://www.tabilga.kg/news-lotereya-tabylga-5/";
const GF_STATE_1 = "WyJbXSIsIjdkNzI3NTdkN2JhMDM3OTQ4ZjE0OWZjOTkxNTAwYWU1Il0=";

function base64url(bytes) {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

async function hmac(secret, message) {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(message));
  return base64url(new Uint8Array(signature));
}

// { icon, token }: icon is which one the visitor must pick, token is an
// opaque signed+expiring value the client echoes back unchanged on submit.
export async function issueCaptchaChallenge(secret) {
  const icon = CAPTCHA_ICONS[Math.floor(Math.random() * CAPTCHA_ICONS.length)];
  const expires = Date.now() + CHALLENGE_TTL_MS;
  const payload = `${icon}.${expires}`;
  const signature = await hmac(secret, payload);
  return { icon, token: `${payload}.${signature}` };
}

async function verifyCaptcha(secret, token, answer) {
  if (typeof token !== "string" || typeof answer !== "string") return false;
  const parts = token.split(".");
  if (parts.length !== 3) return false;
  const [icon, expires, signature] = parts;
  const expected = await hmac(secret, `${icon}.${expires}`);
  if (expected !== signature) return false;
  if (Date.now() > Number(expires)) return false;
  return answer === icon;
}

function buildGfBody(phone, product) {
  const params = new URLSearchParams();
  params.set("partial_entry_id", "pending");
  params.set("input_2", phone);
  params.set("kc_captcha", "kc_human");
  params.set("kc_honeypot", "");
  params.set("input_10", product);
  params.set("is_submit_1", "1");
  params.set("gform_submit", "1");
  params.set("gform_unique_id", "");
  params.set("state_1", GF_STATE_1);
  params.set("gform_target_page_number_1", "0");
  params.set("gform_source_page_number_1", "1");
  params.set("gform_field_values", "");
  return params;
}

// Verifies the phone and the captcha answer, then submits the real Gravity
// Forms entry. Returns { ok: true } or { ok: false, error }, error one of
// "phone" | "captcha" | "upstream" | "bad-request".
export async function submitCallback(secret, body) {
  if (!body || typeof body !== "object") return { ok: false, error: "bad-request" };
  const { phone, product, captcha, token } = body;

  if (!/^[0-9+()\-\s]{9,}$/.test(String(phone || "").trim())) {
    return { ok: false, error: "phone" };
  }
  if (!(await verifyCaptcha(secret, token, captcha))) {
    return { ok: false, error: "captcha" };
  }

  let res;
  try {
    res = await fetch(GF_TARGET_URL, {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body: buildGfBody(String(phone).trim(), String(product || "")),
    });
  } catch {
    return { ok: false, error: "upstream" };
  }
  if (!res.ok) return { ok: false, error: "upstream" };

  const html = await res.text();
  if (!html.includes("gform_confirmation_message_1")) return { ok: false, error: "upstream" };
  return { ok: true };
}
