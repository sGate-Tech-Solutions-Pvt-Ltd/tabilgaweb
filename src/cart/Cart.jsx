import { Link } from "react-router";
import { formatPrice, useCart } from "./CartContext.jsx";
import { usePageMeta } from "../seo/usePageMeta.js";

function Cart() {
  usePageMeta({ title: "Cart", path: "/cart" });

  const { items, subtotal, removeItem, updateQuantity } = useCart();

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
                <Link to="/cart" title="Корзина" aria-current="page">
                  Корзина
                </Link>
              </li>
            </ol>
          </nav>
        </div>
      </section>

      <section className="checkout">
        <div className="container">
          <h1 className="checkout-title">Корзина</h1>

          <div className="checkout-inner">
            {items.length === 0 ? (
              <p>
                Ваша корзина пуста.{" "}
                <Link to="/">Вернуться в магазин</Link>
              </p>
            ) : (
              <>
                <table className="checkout-table">
                  <thead>
                    <tr>
                      <th className="checkout-table-name">Товар</th>
                      <th>Цена</th>
                      <th>Количество</th>
                      <th className="checkout-table-total">Подытог</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {items.map((item) => (
                      <tr key={item.id}>
                        <td className="checkout-table-name">
                          <Link to={item.link}>{item.name}</Link>
                        </td>
                        <td>
                          <span className="checkout-amount">{formatPrice(item.price)}</span>
                        </td>
                        <td>
                          <input
                            type="number"
                            min="1"
                            value={item.quantity}
                            onChange={(event) =>
                              updateQuantity(item.id, Number(event.target.value) || 0)
                            }
                            style={{ width: "4rem" }}
                          />
                        </td>
                        <td className="checkout-table-total">
                          <span className="checkout-amount">
                            {formatPrice(item.price * item.quantity)}
                          </span>
                        </td>
                        <td>
                          <button
                            type="button"
                            className="text-red-600 font-semibold underline"
                            onClick={() => removeItem(item.id)}
                          >
                            Удалить
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="checkout-table-grand">
                      <th>Подытог</th>
                      <td colSpan={4}>
                        <strong className="checkout-amount">{formatPrice(subtotal)}</strong>
                      </td>
                    </tr>
                  </tfoot>
                </table>

                <div className="checkout-place-order">
                  <Link to="/checkout" className="checkout-button">
                    <i className="fas fa-check" aria-hidden="true"></i>
                    Перейти к оформлению заказа
                  </Link>
                </div>
              </>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

export default Cart;
