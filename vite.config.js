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

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  server: { proxy: liveHome },
  preview: { proxy: liveHome },
})
