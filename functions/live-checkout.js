import { proxy } from "./_lib/proxy.js";

// /live-checkout → tabilga.kg's classic checkout page HTML, scraped for the
// checkout nonce by src/api/checkout.js (getCheckoutNonce).
export const onRequestGet = ({ request }) =>
  proxy(request, "https://www.tabilga.kg/checkout/", { method: "GET" });
