import { proxy } from "../_lib/proxy.js";

// /store-api/* → tabilga.kg's WooCommerce Store API (src/api/checkout.js:
// cart + coupons). Catch-all so /store-api/cart, /store-api/cart/add-item,
// etc. all map to the matching wc/store path.
export const onRequest = ({ request, params }) => {
  const segments = Array.isArray(params.path) ? params.path : params.path ? [params.path] : [];
  const path = segments.join("/");
  const search = new URL(request.url).search;
  return proxy(request, `https://www.tabilga.kg/wp-json/wc/store/${path}${search}`);
};
