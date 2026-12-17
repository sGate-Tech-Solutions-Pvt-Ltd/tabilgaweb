import { Link } from 'react-router'
import useDropdown from '../hooks/useDropdown.js'
import logo from '../../public/images/tabilga-logo.png'

function Header() {
  const catalog = useDropdown()
  const cart = useDropdown()

  return (
    <header className="header">
      <div className="header-top">
        <div className="header-container">
          <div className="grid grid-cols-12 gap-x-5 gap-y-4">
            <div className="col-span-12 md:col-span-4 lg:col-span-3">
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

            <div className="col-span-12 md:col-span-8 lg:col-span-6">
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
                <Link to="tel:0505888880">0505-88-88-80</Link>
                {' | '}
                <Link to="tel:0507334433">0507-33-44-33</Link>
                {' | '}
                <Link to="tel:0508334433">0508-33-44-33</Link>
                {' | '}
                <Link to="tel:0509334433">0509-33-44-33</Link>
                {' | '}
                <Link to="tel:0552334433">0552-33-44-33</Link>
                {' | '}
                <Link to="tel:0500334433">0500-33-44-33</Link>
                {' | '}
                <Link to="tel:0556334433">0556-33-44-33</Link>
              </div>
            </div>

            <div className="col-span-12 lg:col-span-3">
              <div className="header-user">
                <div className="header-auth">
                  <Link
                    className="header-login"
                    to="#"
                  >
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
                    <span className="header-cart-count">0</span>
                  </button>

                  <div
                    id="header-cart-dropdown"
                    className={
                      cart.open
                        ? 'header-cart-dropdown is-open'
                        : 'header-cart-dropdown'
                    }
                  >
                    <p>Корзина пуста.</p>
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
                <Link
                  className="header-lottery"
                  to="#"
                >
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
                        ? 'header-catalog-list is-open'
                        : 'header-catalog-list'
                    }
                    aria-label="Каталог"
                  >
                   <ul> 
                    <li><Link to="#">
                      <img src="/images/catalog/fridge.png" alt="" width="25" height="25" />
                      Холодильники
                    </Link></li>
                    <li><Link to="#">
                      <img src="/images/catalog/sofa.png" alt="" width="25" height="25" />
                      Мебель
                    </Link></li>
                    <li><Link to="#">
                      <img src="/images/catalog/washing-machine.png" alt="" width="25" height="25" />
                      Стиральные Машины
                    </Link></li>
                    <li><Link to="#">
                      <img src="/images/catalog/stove.png" alt="" width="25" height="25" />
                      Газовые Плиты
                    </Link></li>
                    <li><Link to="#">
                      <img src="/images/catalog/tv.png" alt="" width="25" height="25" />
                      Телевизоры
                    </Link></li>
                    <li><Link to="#">
                      <img src="/images/catalog/vacuum-cleaner.png" alt="" width="25" height="25" />
                      Пылесосы
                    </Link></li>
                    <li><Link to="#">
                      <img src="/images/catalog/multicooker.png" alt="" width="25" height="25" />
                      Мультиварки
                    </Link></li>
                    <li><Link to="#">
                      <img src="/images/catalog/microwave.png" alt="" width="25" height="25" />
                      Микроволновые печи
                    </Link></li>
                    <li><Link to="#">
                      <img src="/images/catalog/oven.png" alt="" width="25" height="25" />
                      Мини духовки
                    </Link></li>
                    <li><Link to="#">
                      <img src="/images/catalog/hood.jpg" alt="" width="25" height="25" />
                      Вытяжки
                    </Link></li>
                    <li><Link to="#">
                      Кондиционеры
                    </Link></li>
                    <li><Link to="#">
                      <img src="/images/catalog/heater.png" alt="" width="25" height="25" />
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
                  <li><Link to="#">Доставка</Link></li>
                  <li><Link to="#">Цены</Link></li>
                  <li><Link to="#">Оплата</Link></li>
                  <li><Link to="#">Контакты</Link></li>
                  <li><Link to="#">Аренда</Link></li>
                  <li><Link to="#">Лотерея</Link></li>
                </ul>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
