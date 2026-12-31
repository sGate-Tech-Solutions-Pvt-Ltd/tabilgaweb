import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import '@fortawesome/fontawesome-free/css/all.min.css'
import '@fontsource/roboto/400.css'
import '@fontsource/roboto/500.css'
import '@fontsource/roboto/700.css'
import './index.css'
import App from './App.jsx'
import { CartProvider } from './cart/CartContext.jsx'
import { setClientPreload } from './api/woocommerce.js'

const root = document.getElementById('root')

const tree = (
  <StrictMode>
    <BrowserRouter>
      <CartProvider>
        <App />
      </CartProvider>
    </BrowserRouter>
  </StrictMode>
)

// window.__PRELOADED_STATE__ is only present on pages the Worker server-rendered
// (worker/index.js, storefront routes) — everywhere else this mounts fresh,
// exactly as before SSR existed.
if (window.__PRELOADED_STATE__) {
  setClientPreload(window.__PRELOADED_STATE__)
  delete window.__PRELOADED_STATE__
  hydrateRoot(root, tree)
} else {
  createRoot(root).render(tree)
}
