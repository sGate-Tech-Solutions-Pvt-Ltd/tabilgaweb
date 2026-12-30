import { useEffect, useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router";
import { formatPrice, useCart } from "./CartContext.jsx";
import {
  applyCoupon,
  removeCoupon,
  submitCheckout,
  syncCartToStore,
} from "../api/checkout.js";
import { fromMinor } from "../api/woocommerce.js";
import OrderConfetti from "../components/OrderConfetti.jsx";

import SuccessCheck from "../../public/images/SuccessCheck.gif";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Same DD/MM/YYYY format as the live order-received page.
function formatOrderDate(date) {
  const pad = (n) => String(n).padStart(2, "0");
  return `${pad(date.getDate())}/${pad(date.getMonth() + 1)}/${date.getFullYear()}`;
}

function validate(form) {
  const errors = {};
  if (!form.firstName.trim()) errors.firstName = "Это обязательное поле.";
  if (!form.lastName.trim()) errors.lastName = "Это обязательное поле.";
  if (!form.phone.trim()) errors.phone = "Это обязательное поле.";
  if (!form.note.trim()) errors.note = "Это обязательное поле.";
  if (form.email.trim() && !EMAIL_PATTERN.test(form.email.trim())) {
    errors.email = "Введите корректный e-mail.";
  }
  return errors;
}

function Checkout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [couponOpen, setCouponOpen] = useState(false);
  // Captured once on mount: a reload must not bring it back, same as live's
  // session flash message (shown once, then gone).
  const [addedNotice] = useState(location.state?.addedName ?? null);
  const { items, subtotal, clearCart } = useCart();

  useEffect(() => {
    if (location.state?.addedName) {
      navigate(location.pathname, { replace: true, state: null });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    note: "",
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | submitting | done | error
  const [serverError, setServerError] = useState("");
  const [order, setOrder] = useState(null);

  const [couponCode, setCouponCode] = useState("");
  const [couponBusy, setCouponBusy] = useState(false);
  const [couponError, setCouponError] = useState("");
  const [cart, setCart] = useState(null); // last Store API cart: coupons + totals

  const handleChange = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }));
  };

  const handleApplyCoupon = async (event) => {
    event.preventDefault();
    if (!couponCode.trim()) return;

    setCouponBusy(true);
    setCouponError("");
    try {
      await syncCartToStore(items);
      const nextCart = await applyCoupon(couponCode.trim());
      setCart(nextCart);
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

  const discount = cart?.totals
    ? fromMinor(cart.totals.total_discount, cart.totals.currency_minor_unit)
    : 0;
  const total = subtotal - discount;

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (items.length === 0) return;

    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus("submitting");
    setServerError("");
    try {
      await syncCartToStore(items);
      const result = await submitCheckout(form);
      // subtotal resets to 0 once clearCart() runs, so capture it (with any
      // coupon discount applied) for the confirmation view first.
      setOrder({ ...result, total, date: new Date() });
      clearCart();
      setStatus("done");
    } catch (error) {
      setServerError(
        error.message || "Не удалось оформить заказ. Попробуйте ещё раз.",
      );
      setStatus("error");
    }
  };

  // As on tabilga.kg: visiting checkout with an empty cart (not an order just
  // placed) bounces to the cart page instead of showing an empty form.
  if (items.length === 0 && status !== "done") {
    return <Navigate to="/cart" replace />;
  }

  if (status === "done") {
    // Same title, notice and order-overview fields as tabilga.kg's own
    // WooCommerce order-received page.
    return (
      <>
        <OrderConfetti />
        <section className="bookedMain">
          <div className="container">
            <div className="grid grid-cols-12">
              <div className="col-span-12    col-start-0 lg:col-span-6    lg:col-start-4">
                <h1 className="booktitle">Заказ принят</h1>
                <div className="bookorder">
                  <figure>
                    <img src={SuccessCheck} alt="" />
                  </figure>

                  <p className="booktitlesub"><i class="far fa-smile"></i>Спасибо. Ваш заказ был принят.</p>

                  <ul className="mt-4 space-y-1">
                    <li>
                      Номер заказа:&nbsp;<strong>{order.orderId}</strong>
                    </li>
                    <li>
                      Дата:&nbsp;<strong>{formatOrderDate(order.date)}</strong>
                    </li>
                    <li>
                      Итого:&nbsp;<strong>{formatPrice(order.total)}</strong>
                    </li>
                    <li>
                      Метод оплаты:&nbsp;<strong>Offline Payment</strong>
                    </li>
                  </ul>
                </div>

                <p className="backmain">
                  <Link to="/">Вернуться на главную</Link>
                </p>
              </div>
            </div>
          </div>
        </section>
      </>
    );
  }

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
                <Link to="/checkout" title="Checkout" aria-current="page">
                  Checkout
                </Link>
                <span className="ProductDetail-pagecrumbs-separator">»</span>
              </li>
            </ol>
          </nav>
        </div>
      </section>
      <section className="checkout">
        <div className="container">
          <h1 className="checkout-title">Checkout</h1>

          <div className="checkout-inner">
            {addedNotice && (
              <div className="woocommerce-message checkout-added-notice" role="alert">
                <Link to="/cart" className="button wc-forward">
                  Просмотр корзины
                </Link>
                Вы добавили «{addedNotice}» в корзину.
              </div>
            )}

            <p className="checkout-coupon-toggle">
              Есть купон?{" "}
              <button
                type="button"
                aria-expanded={couponOpen}
                onClick={() => setCouponOpen(!couponOpen)}
              >
                Нажмите, чтобы ввести
              </button>
            </p>

            {couponOpen && (
              <form className="checkout-coupon" onSubmit={handleApplyCoupon}>
                <p>Если у вас есть код купона, укажите его ниже.</p>
                <div className="grid grid-cols-12 gap-x-4 gap-y-3">
                  <div className="col-span-12 md:col-span-6">
                    <input
                      type="text"
                      placeholder="Код купона"
                      aria-label="Код купона"
                      value={couponCode}
                      onChange={(event) => setCouponCode(event.target.value)}
                    />
                  </div>
                  <div className="col-span-12 md:col-span-6">
                    <button
                      type="submit"
                      className="checkout-coupon-button"
                      disabled={couponBusy}
                    >
                      {couponBusy ? "Применение..." : "Применить купон"}
                    </button>
                  </div>
                </div>
                {couponError && (
                  <p className="text-red-600 text-sm mt-2">{couponError}</p>
                )}
              </form>
            )}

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

            <form
              className={`checkout-form${status === "submitting" ? " is-submitting" : ""}`}
              onSubmit={handleSubmit}
              noValidate
            >
              <fieldset disabled={status === "submitting"} className="contents">
                <div className="grid grid-cols-12">
                  <div className="col-span-12">
                    <h3 className="checkout-heading">Детали оплаты</h3>

                    <div className="checkout-field">
                      <label>
                        Имя&nbsp;<abbr title="обязательно">*</abbr>
                      </label>
                      <input
                        type="text"
                        value={form.firstName}
                        onChange={handleChange("firstName")}
                      />
                      {errors.firstName && (
                        <p className="text-red-600 text-sm mt-1">
                          {errors.firstName}
                        </p>
                      )}
                    </div>

                    <div className="checkout-field">
                      <label>
                        Фамилия&nbsp;<abbr title="обязательно">*</abbr>
                      </label>
                      <input
                        type="text"
                        value={form.lastName}
                        onChange={handleChange("lastName")}
                      />
                      {errors.lastName && (
                        <p className="text-red-600 text-sm mt-1">
                          {errors.lastName}
                        </p>
                      )}
                    </div>

                    <div className="checkout-field">
                      <label>
                        E-mail&nbsp;<span>(необязательно)</span>
                      </label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={handleChange("email")}
                      />
                      {errors.email && (
                        <p className="text-red-600 text-sm mt-1">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div className="checkout-field">
                      <label>
                        Телефон&nbsp;<abbr title="обязательно">*</abbr>
                      </label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={handleChange("phone")}
                      />
                      {errors.phone && (
                        <p className="text-red-600 text-sm mt-1">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="col-span-12">
                    <h3 className="checkout-heading checkout-heading-notes">
                      Детали
                    </h3>

                    <div className="checkout-field">
                      <label>
                        Заметки&nbsp;<abbr title="обязательно">*</abbr>
                      </label>
                      <textarea
                        placeholder="Notes about your order, e.g. special notes for delivery."
                        value={form.note}
                        onChange={handleChange("note")}
                      ></textarea>
                      {errors.note && (
                        <p className="text-red-600 text-sm mt-1">
                          {errors.note}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                <h3 className="checkout-heading checkout-heading-order">
                  Ваш заказ
                </h3>

                <table className="checkout-table">
                  <thead>
                    <tr>
                      <th className="checkout-table-name">Товар</th>
                      <th className="checkout-table-total">Подытог</th>
                    </tr>
                  </thead>
                  <tbody>
                    {items.length === 0 && (
                      <tr>
                        <td className="checkout-table-name" colSpan={2}>
                          Нет товаров в корзине.
                        </td>
                      </tr>
                    )}
                    {items.map((item) => (
                      <tr key={item.id}>
                        <td className="checkout-table-name">
                          {item.name}&nbsp;{" "}
                          <strong className="checkout-table-qty">
                            ×&nbsp;{item.quantity}
                          </strong>
                        </td>
                        <td className="checkout-table-total">
                          <span className="checkout-amount">
                            {formatPrice(item.price * item.quantity)}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="checkout-table-subtotal">
                      <th>Подытог</th>
                      <td>
                        <span className="checkout-amount">
                          {formatPrice(subtotal)}
                        </span>
                      </td>
                    </tr>
                    {discount > 0 && (
                      <tr className="checkout-table-discount">
                        <th>Скидка по купону</th>
                        <td>
                          <span className="checkout-amount">
                            -{formatPrice(discount)}
                          </span>
                        </td>
                      </tr>
                    )}
                    <tr className="checkout-table-grand">
                      <th>Итого</th>
                      <td>
                        <strong className="checkout-amount">
                          {formatPrice(total)}
                        </strong>
                      </td>
                    </tr>
                  </tfoot>
                </table>

                {status === "error" && (
                  <p className="text-red-600 mb-3">{serverError}</p>
                )}

                <div className="checkout-place-order">
                  <button
                    type="submit"
                    className="checkout-button"
                    disabled={items.length === 0}
                  >
                    <i
                      className={
                        status === "submitting"
                          ? "fas fa-spinner fa-spin"
                          : "fas fa-check"
                      }
                      aria-hidden="true"
                    ></i>
                    {status === "submitting"
                      ? "Оформление заказа..."
                      : "Подтвердить заказ"}
                  </button>
                </div>
              </fieldset>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}

export default Checkout;
