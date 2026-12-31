import { useEffect, useState } from "react";

/*
 * react-slick (ProductGallery.jsx, DiscountProducts.jsx) reads window/document
 * during its own render, which crashes server-side. Server and the client's
 * very first render both show `fallback` (so SSR output and the pre-hydrate
 * client render match exactly, avoiding a hydration mismatch); once mounted,
 * the client swaps in the real widget — a normal post-hydration update, not
 * a mismatch, since hydration itself already completed against `fallback`.
 */
function ClientOnly({ fallback = null, children }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted ? children : fallback;
}

export default ClientOnly;
