import { useState } from "react";
import { Link } from "react-router";
import { formatPrice, useCart } from "./CartContext.jsx";
import { applyCoupon, removeCoupon, syncCartToStore } from "../api/checkout.js";
import { fromMinor } from "../api/woocommerce.js";
import { usePageMeta } from "../seo/usePageMeta.js";

function Cart() {
  usePageMeta({ title: "Cart", path: "/cart" });

  const { items, subtotal, removeItem, updateQuantity } = useCart();

  const [couponCode, setCouponCode] = useState("");
  const [couponBusy, setCouponBusy] = useState(false);
  const [couponError, setCouponError] = useState("");
  const [cart, setCart] = useState(null); // last Store API cart: coupons + totals

  const discount = cart?.totals
    ? fromMinor(cart.totals.total_discount, cart.totals.currency_minor_unit)
    : 0;
  const total = subtotal - discount;

  const handleApplyCoupon = async (event) => {
    event.preventDefault();
    if (!couponCode.trim()) return;

    setCouponBusy(true);
    setCouponError("");
    try {
      await syncCartToStore(items);
      setCart(await applyCoupon(couponCode.trim()));
      setCouponCode("");
    } catch (error) {
      setCouponError(error.message || "Не удалось применить купон.");
    } finally {
      setCouponBusy(false);
    }
  };

  const handleRemoveCoupon = async (code) => {
    setCouponBusy(true);
    try {
      setCart(await removeCoupon(code));
    } finally {
      setCouponBusy(false);
    }
  };

  return (
    <>
      <section className="pagecrumbsMain">
        <div className="container">
          <nav className="ProductDetail-pagecrumbs" aria-label="breadcrumbs">
            <ol>
              <li>
                <Link to="/" title="Табылга">
                  Табылга
                </Link>
                <span className="ProductDetail-pagecrumbs-separator">»</span>
              </li>
              <li>
                <Link to="/cart" title="Cart" aria-current="page">
                  Cart
                </Link>
              </li>
            </ol>
          </nav>
        </div>
      </section>

      <section className="checkout">
        <div className="container">
          <h1 className="checkout-title">Cart</h1>

          {items.length === 0 ? (
            <div className="checkout-inner">
              <p>
                Ваша корзина пуста.{" "}
                <Link to="/">Вернуться в магазин</Link>
              </p>
            </div>
          ) : (
            <div className="cart-layout">
              <div className="cart-main">
                <table className="checkout-table cart-table">
                  <thead>
                    <tr>
                      <th></th>
                      <th className="checkout-table-name">Товар</th>
                      <th>Цена</th>
                      <th>Количество</th>
                      <th className="checkout-table-total">Подытог</th>
                    </tr>
                  </thead>
                  <tbody>
                    {items.map((item) => (
                      <tr key={item.id}>
                        <td className="cart-table-remove">
                          <button
                            type="button"
                            aria-label="Удалить"
                            onClick={() => removeItem(item.id)}
                          >
                            ×
                          </button>
                        </td>
                        <td className="checkout-table-name">
                          <Link to={item.link} className="cart-table-product">
                            {item.image && <img src={item.image} alt="" />}
                            {item.name}
                          </Link>
                        </td>
                        <td>
                          <span className="checkout-amount">{formatPrice(item.price)}</span>
                        </td>
                        <td>
                          <input
                            type="number"
                            min="1"
                            className="cart-table-qty"
                            value={item.quantity}
                            onChange={(event) =>
                              updateQuantity(item.id, Number(event.target.value) || 0)
                            }
                          />
                        </td>
                        <td className="checkout-table-total">
                          <span className="checkout-amount">
                            {formatPrice(item.price * item.quantity)}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {cart?.coupons?.length > 0 && (
                  <ul className="checkout-applied-coupons">
                    {cart.coupons.map((coupon) => (
                      <li key={coupon.code}>
                        Купон «{coupon.code}» применён.{" "}
                        <button
                          type="button"
                          className="text-red-600 font-semibold underline disabled:opacity-50"
                          onClick={() => handleRemoveCoupon(coupon.code)}
                          disabled={couponBusy}
                        >
                          Удалить
                        </button>
                      </li>
                    ))}
                  </ul>
                )}

                <form className="cart-coupon-row" onSubmit={handleApplyCoupon}>
                  <label htmlFor="cart-coupon-code">Купон:</label>
                  <input
                    id="cart-coupon-code"
                    type="text"
                    placeholder="Код купона"
                    value={couponCode}
                    onChange={(event) => setCouponCode(event.target.value)}
                  />
                  <button type="submit" className="checkout-coupon-button" disabled={couponBusy}>
                    {couponBusy ? "Применение..." : "Применить купон"}
                  </button>
                </form>
                {couponError && <p className="text-red-600 text-sm mt-2">{couponError}</p>}
              </div>

              <aside className="cart-totals">
                <h3>СУММА ЗАКАЗОВ</h3>
                <div className="cart-totals-row">
                  <span>Подытог</span>
                  <span className="checkout-amount">{formatPrice(subtotal)}</span>
                </div>
                {discount > 0 && (
                  <div className="cart-totals-row">
                    <span>Скидка по купону</span>
                    <span className="checkout-amount">-{formatPrice(discount)}</span>
                  </div>
                )}
                <div className="cart-totals-row cart-totals-grand">
                  <span>Итого</span>
                  <strong className="checkout-amount">{formatPrice(total)}</strong>
                </div>
                <Link to="/checkout" className="checkout-button">
                  <i className="fas fa-check" aria-hidden="true"></i>
                  Оформить заказ
                </Link>
              </aside>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default Cart;
