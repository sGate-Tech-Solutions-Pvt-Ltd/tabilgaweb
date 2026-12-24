/*
 * tabilga.kg checkout, through the proxies in vite.config.js.
 *
 * Cart: the WooCommerce Store API (/store-api → wc/store), same family
 * src/api/woocommerce.js reads products from. Confirmed by testing directly
 * against the live store: its cart is tracked by the WordPress session
 * cookie, so the browser's default same-origin cookie handling is enough as
 * long as requests go through the proxy (same origin as the page); mutating
 * calls (add/update-item) must also carry the session's nonce, under the
 * exact header name `X-WC-Store-API-Nonce` (the response header of the same
 * name, re-sent).
 *
 * Submitting the order: NOT the Store API's own /checkout route. Confirmed
 * live (order #167037): it creates the order but never runs the "Offline
 * Payment" gateway's process_payment() — that gateway was only ever written
 * for WooCommerce's classic checkout form, so the order it makes stays stuck
 * on "pending", unlike a real order placed on the live site. The classic
 * checkout's own AJAX endpoint (`/?wc-ajax=checkout`, the same request the
 * live checkout page's JS itself submits) does run it correctly (confirmed
 * live: order #167039 went through — cart cleared, redirected to a real
 * order-received page) and needs no address fields the live form doesn't
 * collect either, so that's what's used here. The Store API cart is still
 * used to build up the order's line items: it shares the live site's normal
 * WooCommerce session, which the classic checkout endpoint reads from too.
 */

const STORE_API_BASE = "/store-api";
const STORE_API_NONCE_HEADER = "X-WC-Store-API-Nonce";

let storeApiNonce = null;

class CheckoutError extends Error {
  constructor(message, data) {
    super(message);
    this.name = "CheckoutError";
    this.data = data;
  }
}

async function storeApiRequest(path, { method = "GET", body } = {}) {
  const headers = { Accept: "application/json" };
  if (body !== undefined) headers["Content-Type"] = "application/json";
  if (method !== "GET" && storeApiNonce) headers[STORE_API_NONCE_HEADER] = storeApiNonce;

  const res = await fetch(`${STORE_API_BASE}${path}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  const nextNonce = res.headers.get(STORE_API_NONCE_HEADER);
  if (nextNonce) storeApiNonce = nextNonce;

  const data = await res.json().catch(() => null);
  if (!res.ok) {
    throw new CheckoutError(data?.message || `Request failed: ${res.status}`, data);
  }
  return data;
}

// GET /cart: current Store API cart (also establishes the session + nonce).
export const getCart = () => storeApiRequest("/cart");

async function findCartItemByProductId(productId) {
  const cart = await getCart();
  return cart.items.find((item) => item.id === productId) ?? null;
}

/*
 * Mirrors the local CartContext cart into the live site's own WooCommerce
 * session cart, since the two are built independently (the local cart lives
 * in localStorage). Called once, right before checkout, not on every local
 * cart change.
 */
export async function syncCartToStore(items) {
  if (!storeApiNonce) await getCart();
  for (const item of items) {
    const existing = await findCartItemByProductId(item.id);
    if (existing) {
      if (existing.quantity !== item.quantity) {
        await storeApiRequest("/cart/update-item", {
          method: "POST",
          body: { key: existing.key, quantity: item.quantity },
        });
      }
    } else {
      await storeApiRequest("/cart/add-item", {
        method: "POST",
        body: { id: item.id, quantity: item.quantity },
      });
    }
  }
}

// POST /cart/apply-coupon, POST /cart/remove-coupon: both return the updated
// cart (coupons + totals), same as the Store API's own /cart.
export const applyCoupon = (code) =>
  storeApiRequest("/cart/apply-coupon", { method: "POST", body: { code } });

export const removeCoupon = (code) =>
  storeApiRequest("/cart/remove-coupon", { method: "POST", body: { code } });

// The live store's only enabled gateway ("Offline – Offline Payment").
const PAYMENT_METHOD = "offline_gateway";

async function getCheckoutNonce() {
  const res = await fetch("/live-checkout");
  const html = await res.text();
  const match = html.match(/woocommerce-process-checkout-nonce"\s+value="([^"]+)"/);
  if (!match) {
    throw new CheckoutError("Не удалось получить форму оформления заказа.");
  }
  return match[1];
}

function extractOrderIdFromRedirect(redirect) {
  const match = redirect?.match(/order-received\/(\d+)/);
  return match ? Number(match[1]) : null;
}

// Classic checkout error payload: an HTML <ul> of <li> messages.
function parseFailureMessage(html) {
  const text = new DOMParser().parseFromString(html || "", "text/html").body.textContent;
  return text?.trim() || "Не удалось оформить заказ. Попробуйте ещё раз.";
}

/*
 * The live site's custom `order_notes` field (added by the Checkout Fields
 * plugin in place of the default `order_comments`) is a plain form field on
 * the classic checkout, posted here under that same name.
 */
export async function submitCheckout({ firstName, lastName, email, phone, note }) {
  const nonce = await getCheckoutNonce();

  const body = new URLSearchParams({
    billing_first_name: firstName,
    billing_last_name: lastName,
    billing_email: email || "",
    billing_phone: phone,
    order_notes: note,
    payment_method: PAYMENT_METHOD,
    "woocommerce-process-checkout-nonce": nonce,
    _wp_http_referer: "/checkout/",
  });

  const res = await fetch("/checkout-ajax", {
    method: "POST",
    headers: { "X-Requested-With": "XMLHttpRequest" },
    body,
  });
  const data = await res.json().catch(() => null);

  if (!data || data.result !== "success") {
    throw new CheckoutError(parseFailureMessage(data?.messages), data);
  }

  return { orderId: extractOrderIdFromRedirect(data.redirect), redirect: data.redirect };
}

export { CheckoutError };
