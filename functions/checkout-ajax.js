import { proxy } from "./_lib/proxy.js";

// /checkout-ajax → tabilga.kg's classic checkout AJAX submit endpoint
// (src/api/checkout.js: submitCheckout), the one that actually runs the
// "Offline Payment" gateway's process_payment().
export const onRequestPost = ({ request }) =>
  proxy(request, "https://www.tabilga.kg/?wc-ajax=checkout", { method: "POST" });
