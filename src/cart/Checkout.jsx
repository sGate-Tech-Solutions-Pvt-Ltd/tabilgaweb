import { useState } from "react";
import { Link } from "react-router";

function Checkout() {
  const [couponOpen, setCouponOpen] = useState(false);

  return (
    <>

         <section className="pagecrumbsMain">
        <div className="container">
      <nav className="ProductDetail-pagecrumbs" aria-label="breadcrumbs">
        <ol>
          <li>
            <Link to="/" title="Табылга">Табылга</Link>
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
</div></section>
      <section className="checkout">
        <div className="container">
          <h1 className="checkout-title">Checkout</h1>

          <div className="checkout-inner">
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
              <form
                className="checkout-coupon"
                onSubmit={(event) => event.preventDefault()}
              >
                <p>Если у вас есть код купона, укажите его ниже.</p>
                <div className="grid grid-cols-12 gap-x-4 gap-y-3">
                  <div className="col-span-12 md:col-span-6">
                    <input type="text" placeholder="Код купона" aria-label="Код купона" />
                  </div>
                  <div className="col-span-12 md:col-span-6">
                    <button type="submit" className="checkout-coupon-button">
                      Применить купон
                    </button>
                  </div>
                </div>
              </form>
            )}

            <form
              className="checkout-form"
              onSubmit={(event) => event.preventDefault()}
            >
              <div className="grid grid-cols-12">
                <div className="col-span-12">
                  <h3 className="checkout-heading">Детали оплаты</h3>

                  <div className="checkout-field">
                    <label>
                      Имя&nbsp;<abbr title="обязательно">*</abbr>
                    </label>
                    <input type="text" />
                  </div>

                  <div className="checkout-field">
                    <label>
                      Фамилия&nbsp;<abbr title="обязательно">*</abbr>
                    </label>
                    <input type="text" />
                  </div>

                  <div className="checkout-field">
                    <label>
                      E-mail&nbsp;<span>(необязательно)</span>
                    </label>
                    <input type="email" />
                  </div>

                  <div className="checkout-field">
                    <label>
                      Телефон&nbsp;<abbr title="обязательно">*</abbr>
                    </label>
                    <input type="tel" />
                  </div>
                </div>

                <div className="col-span-12">
                  <h3 className="checkout-heading checkout-heading-notes">Детали</h3>

                  <div className="checkout-field">
                    <label>
                      Заметки&nbsp;<abbr title="обязательно">*</abbr>
                    </label>
                    <textarea placeholder="Notes about your order, e.g. special notes for delivery."></textarea>
                  </div>
                </div>
              </div>

              <h3 className="checkout-heading checkout-heading-order">Ваш заказ</h3>

              <table className="checkout-table">
                <thead>
                  <tr>
                    <th className="checkout-table-name">Товар</th>
                    <th className="checkout-table-total">Подытог</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="checkout-table-name">
                      Диван угловой «Дэлано» (2026) с лежаком&nbsp;{" "}
                      <strong className="checkout-table-qty">×&nbsp;2</strong>
                    </td>
                    <td className="checkout-table-total">
                      <span className="checkout-amount">70,000.00сом</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="checkout-table-name">
                      Стол-трансформер &quot;Арна&quot; (коричневый)&nbsp;{" "}
                      <strong className="checkout-table-qty">×&nbsp;1</strong>
                    </td>
                    <td className="checkout-table-total">
                      <span className="checkout-amount">14,000.00сом</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="checkout-table-name">
                      Стиральная машина TCL 6 кг&nbsp;{" "}
                      <strong className="checkout-table-qty">×&nbsp;1</strong>
                    </td>
                    <td className="checkout-table-total">
                      <span className="checkout-amount">26,000.00сом</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="checkout-table-name">
                      Мини-духовка Artel объемом 36 литров&nbsp;{" "}
                      <strong className="checkout-table-qty">×&nbsp;1</strong>
                    </td>
                    <td className="checkout-table-total">
                      <span className="checkout-amount">6,000.00сом</span>
                    </td>
                  </tr>
                </tbody>
                <tfoot>
                  <tr className="checkout-table-subtotal">
                    <th>Подытог</th>
                    <td>
                      <span className="checkout-amount">116,000.00сом</span>
                    </td>
                  </tr>
                  <tr className="checkout-table-grand">
                    <th>Итого</th>
                    <td>
                      <strong className="checkout-amount">116,000.00сом</strong>
                    </td>
                  </tr>
                </tfoot>
              </table>

              <div className="checkout-place-order">
                <button type="submit" className="checkout-button">
                  <i className="fas fa-check" aria-hidden="true"></i>
                  Подтвердить заказ
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}

export default Checkout;
