import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/*
 * /live-home → tabilga.kg's home page (HTML). The home page reads which
 * products the live "Новые товары" / "Самые продаваемые" blocks show right
 * now (src/api/liveHome.js). The browser may not read tabilga.kg's HTML
 * directly (no CORS header), so it goes through this proxy.
 * Production needs the same rewrite on its server, e.g. nginx:
 *   location = /live-home { proxy_pass https://www.tabilga.kg/; proxy_set_header Host www.tabilga.kg; }
 */
const liveHome = {
  '/live-home': {
    target: 'https://www.tabilga.kg',
    changeOrigin: true,
    secure: true,
    rewrite: () => '/',
  },
}

/*
 * /store-api → tabilga.kg's WooCommerce Store API (src/api/checkout.js: cart +
 * checkout). GET product reads work cross-origin directly (src/api/woocommerce.js),
 * but the cart/checkout endpoints are mutating POSTs that need the Cart-Token /
 * Nonce session headers to round-trip reliably, so they go through this proxy
 * instead, same as /live-home above.
 * Production needs the same rewrite on its server, e.g. nginx:
 *   location /store-api/ { proxy_pass https://www.tabilga.kg/wp-json/wc/store/; proxy_set_header Host www.tabilga.kg; }
 */
const storeApi = {
  '/store-api': {
    target: 'https://www.tabilga.kg/wp-json/wc/store',
    changeOrigin: true,
    secure: true,
    rewrite: (path) => path.replace(/^\/store-api/, ''),
  },
}

/*
 * /live-checkout and /checkout-ajax → tabilga.kg's classic checkout page and
 * its AJAX submit endpoint (src/api/checkout.js). The Store API's own
 * /checkout route doesn't actually run the "Offline Payment" gateway's
 * process_payment() (it was written only for the classic checkout flow), so
 * orders placed through it never leave "pending". The classic flow does, so
 * that's what we submit through — same public endpoints the live checkout
 * page itself posts to, just called from here instead of its own JS.
 * Production needs the same rewrites as /live-home, e.g. nginx:
 *   location = /live-checkout { proxy_pass https://www.tabilga.kg/checkout/; proxy_set_header Host www.tabilga.kg; }
 *   location = /checkout-ajax { proxy_pass https://www.tabilga.kg/?wc-ajax=checkout; proxy_set_header Host www.tabilga.kg; }
 */
const liveCheckout = {
  '/live-checkout': {
    target: 'https://www.tabilga.kg',
    changeOrigin: true,
    secure: true,
    rewrite: () => '/checkout/',
  },
  '/checkout-ajax': {
    target: 'https://www.tabilga.kg',
    changeOrigin: true,
    secure: true,
    rewrite: () => '/?wc-ajax=checkout',
  },
}

const proxy = { ...liveHome, ...storeApi, ...liveCheckout }

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  server: { proxy },
  preview: { proxy },
})
