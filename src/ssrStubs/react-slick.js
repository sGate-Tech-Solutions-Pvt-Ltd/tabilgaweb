/*
 * Stand-in for react-slick in the SSR build only (vite.config.js aliases it
 * here for isSsrBuild). The real package's dependency enquire.js touches
 * `window` at module-import time, before any component ever renders, so
 * importing the real thing at all crashes server-side — ClientOnly.jsx
 * (ProductGallery.jsx, DiscountProducts.jsx) guarantees <Slider> itself is
 * never rendered during SSR, so this never has to do anything but exist.
 */
function Slider() {
  return null;
}

export default Slider;
