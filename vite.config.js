import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { issueCaptchaChallenge, submitCallback } from './worker/gfCallback.js'

/*
 * /callback-captcha and /callback-ajax → the "Call Me Back" form
 * (src/cart/ProductDetails.jsx). Unlike the proxies below these aren't plain
 * passthroughs — they run the actual captcha-issuing/verifying logic — so in
 * production that's worker/index.js (the Cloudflare Worker), and here in dev
 * it's this middleware, both sharing worker/gfCallback.js so the logic can't
 * drift between the two.
 */
const DEV_CAPTCHA_SECRET = 'dev-only-insecure-secret-change-me'

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let data = ''
    req.on('data', (chunk) => { data += chunk })
    req.on('end', () => {
      try {
        resolve(data ? JSON.parse(data) : null)
      } catch (err) {
        reject(err)
      }
    })
    req.on('error', reject)
  })
}

function createCallbackMiddleware() {
  return async (req, res, next) => {
    if (req.url === '/callback-captcha' && req.method === 'GET') {
      const challenge = await issueCaptchaChallenge(DEV_CAPTCHA_SECRET)
      res.setHeader('content-type', 'application/json')
      res.end(JSON.stringify(challenge))
      return
    }

    if (req.url === '/callback-ajax' && req.method === 'POST') {
      let body = null
      try {
        body = await readJsonBody(req)
      } catch {
        body = null
      }
      const result = await submitCallback(DEV_CAPTCHA_SECRET, body)
      res.statusCode = result.ok ? 200 : 400
      res.setHeader('content-type', 'application/json')
      res.end(JSON.stringify(result))
      return
    }

    next()
  }
}

const callbackFormDevMiddleware = {
  name: 'callback-form-dev-middleware',
  configureServer(server) {
    server.middlewares.use(createCallbackMiddleware())
  },
  configurePreviewServer(server) {
    server.middlewares.use(createCallbackMiddleware())
  },
}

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
 * checkout, src/api/woocommerce.js: product reads). All of it goes through
 * this proxy, not straight to tabilga.kg: cart/checkout are mutating POSTs
 * that need the Cart-Token/Nonce session headers to round-trip reliably, and
 * product GETs go through it too so production's Worker (worker/index.js)
 * can cache them at the edge instead of every visitor's browser re-fetching
 * the catalog from tabilga.kg on every page load.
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
 * /wp-api → tabilga.kg's WordPress core REST API (src/api/wp.js,
 * src/api/wordpress.js: blog posts, pages, categories, tags, media, users).
 * Same reasoning as /store-api above: goes through this proxy so production's
 * Worker can cache these GETs at the edge.
 * Production needs the same rewrite on its server, e.g. nginx:
 *   location /wp-api/ { proxy_pass https://www.tabilga.kg/wp-json/wp/v2/; proxy_set_header Host www.tabilga.kg; }
 */
const wpApi = {
  '/wp-api': {
    target: 'https://www.tabilga.kg/wp-json/wp/v2',
    changeOrigin: true,
    secure: true,
    rewrite: (path) => path.replace(/^\/wp-api/, ''),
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

const proxy = { ...liveHome, ...storeApi, ...wpApi, ...liveCheckout }

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [
    react(),
    tailwindcss(),
    callbackFormDevMiddleware,
  ],
  server: { proxy },
  preview: { proxy },
  // The SSR bundle runs in the Cloudflare Worker (worker/index.js), not old
  // browsers — the client build's default target doesn't support top-level
  // await, which src/api/ssrAccess.js relies on to keep node:async_hooks out
  // of the client bundle.
  build: isSsrBuild ? { target: 'esnext' } : undefined,
  resolve: {
    alias: isSsrBuild
      ? {
          // react-slick's dependency enquire.js touches `window` at module-import
          // time — crashes the SSR build even though <Slider> itself is never
          // rendered there (see src/components/ClientOnly.jsx). Swap in a stub
          // for this build only; the client build keeps the real package.
          'react-slick': fileURLToPath(new URL('./src/ssrStubs/react-slick.js', import.meta.url)),
        }
      : undefined,
  },
}))
