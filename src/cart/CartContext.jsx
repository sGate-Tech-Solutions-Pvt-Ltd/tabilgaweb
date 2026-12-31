import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { decodeHtml, fromMinor, productLink } from "../api/woocommerce.js";

/*
 * Shopping cart: kept in React state and saved to localStorage so it
 * survives reloads. Items: { id, name, image, link, price (сом), quantity }.
 */

const STORAGE_KEY = "tabilga-cart";

const CartContext = createContext(null);

function loadCart() {
  if (typeof localStorage === "undefined") return []; // SSR: no cart in server-rendered markup
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved.filter((item) => item && item.id != null) : [];
  } catch {
    return [];
  }
}

// 35000 → "35,000.00сом" (same format as the old static cart)
export function formatPrice(value, symbol = "сом") {
  const amount = Number(value) || 0;
  return (
    amount.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + symbol
  );
}

// Store API product → cart item
function toCartItem(product) {
  const prices = product.prices ?? {};
  const unit = prices.currency_minor_unit ?? 2;
  const image = product.images?.[0];
  return {
    id: product.id,
    name: decodeHtml(product.name),
    image: image ? image.thumbnail || image.src : "",
    link: productLink(product),
    price: prices.price != null && prices.price !== "" ? fromMinor(prices.price, unit) : 0,
  };
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(loadCart);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* storage full or blocked: cart still works for this visit */
    }
  }, [items]);

  // keep tabs in sync
  useEffect(() => {
    const onStorage = (event) => {
      if (event.key === STORAGE_KEY) setItems(loadCart());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const addItem = useCallback((product, quantity = 1) => {
    if (!product || product.id == null) return;
    const next = toCartItem(product);
    setItems((current) => {
      const existing = current.find((item) => item.id === next.id);
      if (existing) {
        return current.map((item) =>
          item.id === next.id ? { ...item, ...next, quantity: item.quantity + quantity } : item,
        );
      }
      return [...current, { ...next, quantity }];
    });
  }, []);

  const removeItem = useCallback((id) => {
    setItems((current) => current.filter((item) => item.id !== id));
  }, []);

  const updateQuantity = useCallback((id, quantity) => {
    setItems((current) =>
      quantity > 0
        ? current.map((item) => (item.id === id ? { ...item, quantity } : item))
        : current.filter((item) => item.id !== id),
    );
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const value = useMemo(() => {
    const count = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    return { items, count, subtotal, addItem, removeItem, updateQuantity, clearCart };
  }, [items, addItem, removeItem, updateQuantity, clearCart]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const cart = useContext(CartContext);
  if (!cart) throw new Error("useCart must be used inside <CartProvider>");
  return cart;
}
