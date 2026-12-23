import { useEffect, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router";
import useDropdown from "../hooks/useDropdown.js";
import { formatPrice, useCart } from "../cart/CartContext.jsx";
import logo from "../../public/images/tabilga-logo.png";
import { categoryLink, findCategoryByName, useCategories } from "../api/woocommerce.js";

/*
 * Catalog menu. `path` is the category's URL on tabilga.kg (same on this site);
 * otherwise `id` (WooCommerce category id) or `match` (by name) finds it at runtime.
 */
const CATALOG_MENU = [
  { path: "/tehnika-kuhni/holodilniki-i-morozilnye-kamery/dvuhkamernye-holodilniki/", label: "Холодильники", icon: "/images/catalog/fridge.png" },
  { path: "/mebel/", label: "Мебель", icon: "/images/catalog/sofa.png" },
  { path: "/stiralnyye-mashiny/", label: "Стиральные Машины", icon: "/images/catalog/washing-machine.png" },
  { path: "/tehnika-kuhni/gazovyye-plity/", label: "Газовые Плиты", icon: "/images/catalog/stove.png" },
  { path: "/televizory/", label: "Телевизоры", icon: "/images/catalog/tv.png" },
  { path: "/pylesos/", label: "Пылесосы", icon: "/images/catalog/vacuum-cleaner.png" },
  { path: "/tehnika-kuhni/tehnika-dlya-prigotovleniya-blyud/multivarki/", label: "Мультиварки", icon: "/images/catalog/multicooker.png" },
  { path: "/tehnika-kuhni/tehnika-dlya-prigotovleniya-blyud/mikrovolnovye-pechi/", label: "Микроволновые печи", icon: "/images/catalog/microwave.png" },
  { path: "/tehnika-kuhni/tehnika-dlya-prigotovleniya-blyud/mini-duhovki/", label: "Мини духовки", icon: "/images/catalog/oven.png" },
  { match: "вытяжк", label: "Вытяжки", icon: "/images/catalog/hood.jpg" },
  { path: "/air-konditsionery/", label: "Кондиционеры" },
  { path: "/obogrevateli/", label: "Обогреватели", icon: "/images/catalog/heater.png" },
  // parents: open a page listing their sub-categories (shops), then products
  { id: 457, label: "Магазины электроники" },
  { id: 309, label: "Магазины мебели" },
];

const menuLinkClass = ({ isActive }) =>
  isActive ? "header-menu-link is-active" : "header-menu-link";

function Header() {
  const catalog = useDropdown();
  const cart = useDropdown();
  const cartState = useCart();
  const categories = useCategories();
  const navigate = useNavigate();
  const location = useLocation();
  const [query, setQuery] = useState("");

  // Keep the box in sync with the URL: show the term while on the search
  // results page, and clear it once the user navigates anywhere else.
  useEffect(() => {
    const isSearchPath = location.pathname === "/" || location.pathname.startsWith("/page/");
    if (isSearchPath) {
      const s = new URLSearchParams(location.search).get("s");
      setQuery(s || "");
    } else {
      setQuery("");
    }
  }, [location.pathname, location.search]);

  const handleSearch = (event) => {
    event.preventDefault();
    const q = query.trim();
    if (q) navigate(`/?s=${encodeURIComponent(q)}`);
  };

  return (
    <header className="header">
      <div className="header-top">
        <div className="container">
          <div className="grid grid-cols-12 gap-x-5 gap-y-4">
            <div className="col-span-12 md:col-span-4 lg:col-span-4">
              <div className="header-mobile-phones">
                <p>
                  <i className="fas fa-phone-alt" aria-hidden="true"></i>
                  <i className="fab fa-whatsapp" aria-hidden="true"></i>
                  <Link to="tel:0505888880">0505-88-88-80</Link>
                </p>
                <p>
                  <i className="fas fa-phone-alt" aria-hidden="true"></i>
                  <i className="fab fa-whatsapp" aria-hidden="true"></i>
                  <Link to="tel:0507334433">0507-33-44-33</Link>
                  <Link to="tel:0508334433">0508-33-44-33</Link>
                </p>
                <p>
                  <i className="fas fa-phone-alt" aria-hidden="true"></i>
                  <i className="fab fa-whatsapp" aria-hidden="true"></i>
                  <Link to="tel:0509334433">0509-33-44-33</Link>
                  <Link to="tel:0552334433">0552-33-44-33</Link>
                </p>
              </div>

              <div className="header-logo">
                <Link to="/">
                  <img src={logo} alt="Табылга" width="410" height="107" />
                </Link>
              </div>
            </div>

            <div className="col-span-12 md:col-span-8 lg:col-span-5">
              <form className="header-search" role="search" onSubmit={handleSearch}>
                <input
                  type="search"
                  name="s"
                  className="header-search-input"
                  placeholder="Я ИЩУ...."
                  aria-label="Поиск"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                />
                <button type="submit" className="header-search-button">
                  Найти
                </button>
              </form>

              <div className="header-phones">
                <span className="header-phones-icon">
                  <i className="fas fa-phone-alt" aria-hidden="true"></i>
                  <i className="fab fa-whatsapp" aria-hidden="true"></i>
                </span>
                <ul>
                  <li>
                    <Link to="tel:0505888880">0505-88-88-80</Link>
                  </li>

                  <li>
                    {" "}
                    <Link to="tel:0507334433">0507-33-44-33</Link>
                  </li>

                  <li>
                    <Link to="tel:0508334433">0508-33-44-33</Link>
                  </li>

                  <li>
                    <Link to="tel:0509334433">0509-33-44-33</Link>
                  </li>

                  <li>
                    <Link to="tel:0552334433">0552-33-44-33</Link>
                  </li>

                  <li>
                    <Link to="tel:0500334433">0500-33-44-33</Link>
                  </li>

                  <li>
                    <Link to="tel:0556334433">0556-33-44-33</Link>
                  </li>
                </ul>
              </div>
            </div>

            <div className="col-span-12 lg:col-span-3">
              <div className="header-user">
                <div className="header-auth">
                  <Link className="header-login" to="/login">
                    <i className="far fa-user" aria-hidden="true"></i>
                    Войти
                  </Link>
                  <span className="header-auth-divider">/</span>
                  <Link to="#">Регистрация</Link>
                </div>

                <div
                  className="header-cart"
                  ref={cart.ref}
                  onPointerEnter={cart.handleHover}
                  onPointerLeave={cart.handleHover}
                >
                  <button
                    type="button"
                    className="header-cart-button"
                    aria-label="Корзина"
                    aria-expanded={cart.open}
                    aria-controls="header-cart-dropdown"
                    onClick={cart.handleClick}
                  >
                    <i className="fas fa-shopping-cart" aria-hidden="true"></i>
                    <span className="header-cart-count">{cartState.count}</span>
                  </button>

                  <div
                    id="header-cart-dropdown"
                    className={
                      cart.open
                        ? "header-cart-dropdown is-open"
                        : "header-cart-dropdown"
                    }
                  >
                    {cartState.items.length === 0 ? (
                      <p>Нет товаров в корзине.</p>
                    ) : (
                      <>
                        <ul className="header-cart-list">
                          {cartState.items.map((item) => (
                            <li key={item.id} className="header-cart-item">
                              <Link
                                to="#"
                                className="header-cart-remove"
                                aria-label="Удалить эту позицию"
                                onClick={(event) => {
                                  event.preventDefault();
                                  cartState.removeItem(item.id);
                                }}
                              >
                                <i className="fas fa-times" aria-hidden="true"></i>
                              </Link>
                              <Link to={item.link} className="header-cart-product" onClick={cart.close}>
                                {item.image && (
                                  <img src={item.image} alt={item.name} width="100" height="100" loading="lazy" />
                                )}
                                <span>{item.name}</span>
                              </Link>
                              <span className="header-cart-quantity">
                                {item.quantity} × <strong>{formatPrice(item.price)}</strong>
                              </span>
                            </li>
                          ))}
                        </ul>

                        <p className="header-cart-total">
                          <span>Подытог:</span>
                          <strong>{formatPrice(cartState.subtotal)}</strong>
                        </p>

                        <div className="header-cart-buttons">
                          <Link to="/checkout" className="header-cart-checkout" onClick={cart.close}>
                            <i className="fas fa-shopping-cart" aria-hidden="true"></i>
                            Оформление заказа
                          </Link>
                          <Link to="/checkout" className="header-cart-view" onClick={cart.close}>
                            <i className="fas fa-eye" aria-hidden="true"></i>
                            Просмотр корзины
                          </Link>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="header-bottom">
        <div className="header-container">
          <div className="grid grid-cols-12 gap-x-5 gap-y-4">
            <div className="order-last col-span-12 md:order-none md:col-span-4 lg:col-span-3">
              <div className="header-buttons">
                <Link className="header-lottery" to="/lotereya/">
                  Лотерея
                </Link>

                <div
                  className="header-catalog"
                  ref={catalog.ref}
                  onPointerEnter={catalog.handleHover}
                  onPointerLeave={catalog.handleHover}
                >
                  <button
                    type="button"
                    className="header-catalog-button"
                    aria-expanded={catalog.open}
                    aria-controls="header-catalog-list"
                    onClick={catalog.handleClick}
                  >
                    <i className="fas fa-bars" aria-hidden="true"></i>
                    <span>Каталог</span>
                  </button>

                  <nav
                    id="header-catalog-list"
                    className={
                      catalog.open
                        ? "header-catalog-list is-open"
                        : "header-catalog-list"
                    }
                    aria-label="Каталог"
                  >
                    <ul>
                      {CATALOG_MENU.map((item) => {
                        // `path` = same URL as on tabilga.kg; `id` / `match` resolve once categories load
                        const category = item.path
                          ? null
                          : item.id
                            ? categories?.find((c) => c.id === item.id)
                            : findCategoryByName(categories, item.match);
                        const to = item.path ?? (category ? categoryLink(category) : "#");
                        return (
                          <li key={item.label}>
                            <Link to={to} onClick={catalog.close}>
                              {item.icon && (
                                <img src={item.icon} alt="" width="25" height="25" />
                              )}
                              <span className="header-catalog-label">{item.label}</span>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </nav>
                </div>
              </div>
            </div>

            <div className="col-span-12 md:col-span-8 lg:col-span-9">
              <nav className="header-menu" aria-label="Главное меню">
                <ul>
                  <li>
                    <NavLink to="/Dostavka" className={menuLinkClass}>Доставка</NavLink>
                  </li>
                  <li>
                    <NavLink to="/Tseny" className={menuLinkClass}>Цены</NavLink>
                  </li>
                  <li>
                    <NavLink to="/Oplata" className={menuLinkClass}>Оплата</NavLink>
                  </li>
                  <li>
                    <NavLink to="/kontakty" className={menuLinkClass}>Контакты</NavLink>
                  </li>
                  <li>
                    <NavLink to="/arenda" className={menuLinkClass}>Аренда</NavLink>
                  </li>
                  <li>
                    <NavLink to="/Lotereya" className={menuLinkClass}>Лотерея</NavLink>
                  </li>
                </ul>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
