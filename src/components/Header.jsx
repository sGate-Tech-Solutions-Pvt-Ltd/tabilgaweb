import { Link, NavLink } from "react-router";
import useDropdown from "../hooks/useDropdown.js";
import logo from "../../public/images/tabilga-logo.png";

const menuLinkClass = ({ isActive }) =>
  isActive ? "header-menu-link is-active" : "header-menu-link";

function Header() {
  const catalog = useDropdown();
  const cart = useDropdown();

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
              <form className="header-search" role="search" method="get">
                <input
                  type="search"
                  name="s"
                  className="header-search-input"
                  placeholder="Я ИЩУ...."
                  aria-label="Поиск"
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
                    <span className="header-cart-count">5</span>
                  </button>

                  <div
                    id="header-cart-dropdown"
                    className={
                      cart.open
                        ? "header-cart-dropdown is-open"
                        : "header-cart-dropdown"
                    }
                  >
                    <ul className="header-cart-list">
                      <li className="header-cart-item">
                        <Link to="#" className="header-cart-remove" aria-label="Удалить эту позицию">
                          <i className="fas fa-times" aria-hidden="true"></i>
                        </Link>
                        <Link to="#" className="header-cart-product">
                          <img src="/images/products/delano-2026-1-ky.jpg" alt="Диван угловой «Дэлано» (2026) с лежаком" width="100" height="100" loading="lazy" />
                          <span>Диван угловой «Дэлано» (2026) с лежаком</span>
                        </Link>
                        <span className="header-cart-quantity">
                          2 × <strong>35,000.00сом</strong>
                        </span>
                      </li>
                      <li className="header-cart-item">
                        <Link to="#" className="header-cart-remove" aria-label="Удалить эту позицию">
                          <i className="fas fa-times" aria-hidden="true"></i>
                        </Link>
                        <Link to="#" className="header-cart-product">
                          <img src="/images/products/stol-transformer-arna-korichnevyj-300.jpg" alt="Стол-трансформер &quot;Арна&quot; (коричневый)" width="100" height="100" loading="lazy" />
                          <span>Стол-трансформер &quot;Арна&quot; (коричневый)</span>
                        </Link>
                        <span className="header-cart-quantity">
                          1 × <strong>14,000.00сом</strong>
                        </span>
                      </li>
                      <li className="header-cart-item">
                        <Link to="#" className="header-cart-remove" aria-label="Удалить эту позицию">
                          <i className="fas fa-times" aria-hidden="true"></i>
                        </Link>
                        <Link to="#" className="header-cart-product">
                          <img src="/images/products/stiralnaya-mashina-tcl-6-kg-300.jpg" alt="Стиральная машина TCL 6 кг" width="100" height="100" loading="lazy" />
                          <span>Стиральная машина TCL 6 кг</span>
                        </Link>
                        <span className="header-cart-quantity">
                          1 × <strong>26,000.00сом</strong>
                        </span>
                      </li>
                      <li className="header-cart-item">
                        <Link to="#" className="header-cart-remove" aria-label="Удалить эту позицию">
                          <i className="fas fa-times" aria-hidden="true"></i>
                        </Link>
                        <Link to="#" className="header-cart-product">
                          <img src="/images/products/mini-duhovka-artel-36-litrov-300.jpg" alt="Мини-духовка Artel объемом 36 литров" width="100" height="100" loading="lazy" />
                          <span>Мини-духовка Artel объемом 36 литров</span>
                        </Link>
                        <span className="header-cart-quantity">
                          1 × <strong>6,000.00сом</strong>
                        </span>
                      </li>
                    </ul>

                    <p className="header-cart-total">
                      <span>Подытог:</span>
                      <strong>116,000.00сом</strong>
                    </p>

                    <div className="header-cart-buttons">
                      <Link to="/product-details" className="header-cart-checkout">
                        <i className="fas fa-shopping-cart" aria-hidden="true"></i>
                        Оформление заказа
                      </Link>
                      <Link to="#" className="header-cart-view">
                        <i className="fas fa-eye" aria-hidden="true"></i>
                        Просмотр корзины
                      </Link>
                    </div>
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
                <Link className="header-lottery" to="#">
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
                      <li>
                        <Link to="#">
                          <img
                            src="/images/catalog/fridge.png"
                            alt=""
                            width="25"
                            height="25"
                          />
                          Холодильники
                        </Link>
                      </li>
                      <li>
                        <Link to="#">
                          <img
                            src="/images/catalog/sofa.png"
                            alt=""
                            width="25"
                            height="25"
                          />
                          Мебель
                        </Link>
                      </li>
                      <li>
                        <Link to="#">
                          <img
                            src="/images/catalog/washing-machine.png"
                            alt=""
                            width="25"
                            height="25"
                          />
                          Стиральные Машины
                        </Link>
                      </li>
                      <li>
                        <Link to="#">
                          <img
                            src="/images/catalog/stove.png"
                            alt=""
                            width="25"
                            height="25"
                          />
                          Газовые Плиты
                        </Link>
                      </li>
                      <li>
                        <Link to="#">
                          <img
                            src="/images/catalog/tv.png"
                            alt=""
                            width="25"
                            height="25"
                          />
                          Телевизоры
                        </Link>
                      </li>
                      <li>
                        <Link to="#">
                          <img
                            src="/images/catalog/vacuum-cleaner.png"
                            alt=""
                            width="25"
                            height="25"
                          />
                          Пылесосы
                        </Link>
                      </li>
                      <li>
                        <Link to="#">
                          <img
                            src="/images/catalog/multicooker.png"
                            alt=""
                            width="25"
                            height="25"
                          />
                          Мультиварки
                        </Link>
                      </li>
                      <li>
                        <Link to="#">
                          <img
                            src="/images/catalog/microwave.png"
                            alt=""
                            width="25"
                            height="25"
                          />
                          Микроволновые печи
                        </Link>
                      </li>
                      <li>
                        <Link to="#">
                          <img
                            src="/images/catalog/oven.png"
                            alt=""
                            width="25"
                            height="25"
                          />
                          Мини духовки
                        </Link>
                      </li>
                      <li>
                        <Link to="#">
                          <img
                            src="/images/catalog/hood.jpg"
                            alt=""
                            width="25"
                            height="25"
                          />
                          Вытяжки
                        </Link>
                      </li>
                      <li>
                        <Link to="#">Кондиционеры</Link>
                      </li>
                      <li>
                        <Link to="#">
                          <img
                            src="/images/catalog/heater.png"
                            alt=""
                            width="25"
                            height="25"
                          />
                          Обогреватели
                        </Link>
                      </li>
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
