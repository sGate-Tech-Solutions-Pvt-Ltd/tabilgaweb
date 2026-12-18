import { useState } from "react";
import { Link } from "react-router";

function Refrigerators() {
  const [closed, setClosed] = useState({});
  const [priceMin, setPriceMin] = useState(0);
  const [priceMax, setPriceMax] = useState(175000);

  const priceLimit = 175000;
  const priceStep = 1000;

  const changeMin = (event) => {
    setPriceMin(Math.min(Number(event.target.value), priceMax - priceStep));
  };

  const changeMax = (event) => {
    setPriceMax(Math.max(Number(event.target.value), priceMin + priceStep));
  };

  const toggleGroup = (name) => {
    setClosed((current) => ({ ...current, [name]: !current[name] }));
  };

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
                <Link to="#" title="Техника для кухни">Техника для кухни</Link>
                <span className="ProductDetail-pagecrumbs-separator">»</span>
              </li>
              <li>
                <Link to="#" title="Холодильники и морозильные камеры">Холодильники и морозильные камеры</Link>
                <span className="ProductDetail-pagecrumbs-separator">»</span>
              </li>
              <li>
                <Link to="/dvuhkamernye-holodilniki" title="Купить Холодильник в Бишкеке" aria-current="page">Купить Холодильник в Бишкеке</Link>
                <span className="ProductDetail-pagecrumbs-separator">»</span>
              </li>
            </ol>
          </nav>
        </div>
      </section>

      <section className="Refrigerators">
        <div className="container">
          <h1 className="Refrigerators-title">Купить Холодильник в Бишкеке</h1>

          <div className="grid grid-cols-12">
            <div className="col-span-12 md:col-span-9 md:col-start-4 md:row-start-1">
              <div className="Refrigerators-content">
                <div className="Refrigerators-toolbar">
                  <div className="grid grid-cols-3 md:grid-cols-5">
                    <div>
                      <Link to="#" className="Refrigerators-brand"><img src="/images/refrigerators/brand-indesit.png" alt="Indesit" /></Link>
                    </div>
                    <div>
                      <Link to="#" className="Refrigerators-brand"><img src="/images/refrigerators/brand-biryusa.png" alt="Бирюса" /></Link>
                    </div>
                    <div>
                      <Link to="#" className="Refrigerators-brand"><img src="/images/refrigerators/brand-atlant.png" alt="Atlant" /></Link>
                    </div>
                    <div>
                      <Link to="#" className="Refrigerators-brand"><img src="/images/refrigerators/brand-samsung.png" alt="Samsung" /></Link>
                    </div>
                    <div>
                      <Link to="#" className="Refrigerators-brand"><img src="/images/refrigerators/brand-lg.png" alt="LG" /></Link>
                    </div>
                    <div>
                      <Link to="#" className="Refrigerators-brand"><img src="/images/refrigerators/brand-beko.png" alt="BEKO" /></Link>
                    </div>
                    <div>
                      <Link to="#" className="Refrigerators-brand"><img src="/images/refrigerators/brand-artel.png" alt="Artel" /></Link>
                    </div>
                    <div>
                      <Link to="#" className="Refrigerators-brand"><img src="/images/refrigerators/brand-blesk.png" alt="Blesk" /></Link>
                    </div>
                    <div className="col-span-3 md:col-span-2 md:col-start-4">
                      <div className="Refrigerators-sort">
                        <select aria-label="Заказ в магазине" defaultValue="date">
                          <option value="date">Свежие объявления</option>
                          <option value="price">По цене (сначала дешевле)</option>
                          <option value="price-desc">По цене (сначала дорогие)</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>

                <ul className="Refrigerators-list">
                  <li className="Refrigerators-item">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[28%_44.7%_27.3%]">
                      <div>
                        <Link to="/product-details" className="Refrigerators-thumb is-wide">
                          <img src="/images/refrigerators/lottery-kg.jpg" alt="🚗🚗 Лотерея-2027 идёт! 🎁 ВЫИГРАЙТЕ один из двух новых Changan Benben E-Star" />
                          <img src="/images/refrigerators/lottery-ru.jpg" alt="" aria-hidden="true" />
                        </Link>
                      </div>
                      <div className="md:col-span-2 md:row-start-2 lg:col-span-1 lg:col-start-2 lg:row-start-1">
                        <div className="Refrigerators-info">
                          <ul className="Refrigerators-cats">
                            <li><Link to="#">Artel</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">AUX</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">BEKO</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Blesk</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Ferre</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Gree</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Hanza</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Hisense</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Indesit</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Itimat</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">LG</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Midea</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Samsung</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Simfer</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Snowcap</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">TCL</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Yasin</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Авангард</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Атлант</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Бирюса</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Витринные холодильники</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Водонагреватели</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Встраиваемые духовки</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Встраиваемые поверхности</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Вытяжки</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Газовые плиты</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Газовые поверхности</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Диспенсеры и помпы для воды</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">для сухой уборки</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Индукционные плиты</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Комбинированные плиты</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Комбинированные поверхности</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Кондиционеры</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Кресла</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Кровати</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Кровати двухъярусные</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Купить Диван в Бишкеке</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Купить Мебель в Бишкеке недорого - Торговый Центр Табылга</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Купить Холодильник в Бишкеке</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Кухонные гарнитуры</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Кухонные уголки</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Микроволновые печи</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Мини духовки</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Морозильные камеры</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Мультиварки</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Обогреватели</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Однокамерные холодильники</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Плиты</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Полноразмерные посудомоечные машины</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Посудомоечные машины</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Пылесосы</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Спальные гарнитуры</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Стенки мебельные</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Стиральные Машины</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Столы столики и стулья</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Телевизоры</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Техника для кухни</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Техника для приготовления блюд</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Техника для приготовления напитков</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Узкие посудомоечные машины</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Холодильники Side By Side</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Холодильники и морозильные камеры</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Шкафы</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Электрические духовки</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Электрические плиты</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Электрические поверхности</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Электрочайники</Link></li>
                          </ul>
                          <h5 className="Refrigerators-name">
                            <Link to="/product-details">🚗🚗 Лотерея-2027 идёт! 🎁 ВЫИГРАЙТЕ один из двух новых Changan Benben E-Star</Link>
                          </h5>
                        </div>
                      </div>
                      <div className="md:col-start-2 md:row-start-1 lg:col-start-3">
                        <div className="Refrigerators-buy">
                          <div className="Refrigerators-price-tag">0.00<span>сом</span></div>
                          <Link to="/checkout" className="Refrigerators-cart">Купить</Link>
                        </div>
                      </div>
                    </div>
                  </li>

                  <li className="Refrigerators-item">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[28%_44.7%_27.3%]">
                      <div>
                        <Link to="/product-details" className="Refrigerators-thumb is-wide">
                          <img src="/images/refrigerators/lottery-kg.jpg" alt="🚗🚗 Лотерея-2027 идёт! 🎁 ВЫИГРАЙТЕ один из двух новых Changan Benben E-Star" />
                          <img src="/images/refrigerators/lottery-ru.jpg" alt="" aria-hidden="true" />
                        </Link>
                      </div>
                      <div className="md:col-span-2 md:row-start-2 lg:col-span-1 lg:col-start-2 lg:row-start-1">
                        <div className="Refrigerators-info">
                          <ul className="Refrigerators-cats">
                            <li><Link to="#">Artel</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">AUX</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">BEKO</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Blesk</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Ferre</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Gree</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Hanza</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Hisense</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Indesit</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Itimat</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">LG</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Midea</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Samsung</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Simfer</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Snowcap</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">TCL</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Yasin</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Авангард</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Атлант</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Бирюса</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Витринные холодильники</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Водонагреватели</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Встраиваемые духовки</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Встраиваемые поверхности</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Вытяжки</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Газовые плиты</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Газовые поверхности</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Диспенсеры и помпы для воды</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">для сухой уборки</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Индукционные плиты</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Комбинированные плиты</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Комбинированные поверхности</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Кондиционеры</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Кресла</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Кровати</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Кровати двухъярусные</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Купить Диван в Бишкеке</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Купить Мебель в Бишкеке недорого - Торговый Центр Табылга</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Купить Холодильник в Бишкеке</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Кухонные гарнитуры</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Кухонные уголки</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Микроволновые печи</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Мини духовки</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Морозильные камеры</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Мультиварки</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Обогреватели</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Однокамерные холодильники</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Плиты</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Полноразмерные посудомоечные машины</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Посудомоечные машины</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Пылесосы</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Спальные гарнитуры</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Стенки мебельные</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Стиральные Машины</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Столы столики и стулья</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Телевизоры</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Техника для кухни</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Техника для приготовления блюд</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Техника для приготовления напитков</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Узкие посудомоечные машины</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Холодильники Side By Side</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Холодильники и морозильные камеры</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Шкафы</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Электрические духовки</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Электрические плиты</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Электрические поверхности</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Электрочайники</Link></li>
                          </ul>
                          <h5 className="Refrigerators-name">
                            <Link to="/product-details">🚗🚗 Лотерея-2027 идёт! 🎁 ВЫИГРАЙТЕ один из двух новых Changan Benben E-Star</Link>
                          </h5>
                        </div>
                      </div>
                      <div className="md:col-start-2 md:row-start-1 lg:col-start-3">
                        <div className="Refrigerators-buy">
                          <div className="Refrigerators-price-tag">0.00<span>сом</span></div>
                          <Link to="/checkout" className="Refrigerators-cart">Купить</Link>
                        </div>
                      </div>
                    </div>
                  </li>

                  <li className="Refrigerators-item">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[28%_44.7%_27.3%]">
                      <div>
                        <Link to="/product-details" className="Refrigerators-thumb is-wide">
                          <img src="/images/refrigerators/lottery-kg.jpg" alt="🚗🚗 Лотерея-2027 идёт! 🎁 ВЫИГРАЙТЕ один из двух новых Changan Benben E-Star" />
                          <img src="/images/refrigerators/lottery-ru.jpg" alt="" aria-hidden="true" />
                        </Link>
                      </div>
                      <div className="md:col-span-2 md:row-start-2 lg:col-span-1 lg:col-start-2 lg:row-start-1">
                        <div className="Refrigerators-info">
                          <ul className="Refrigerators-cats">
                            <li><Link to="#">Artel</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Artel</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Artel</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Atlant</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">AUX</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Avangard</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">BEKO</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">BEKO</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">BEKO</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Blesk</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Ferre</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Gree</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Hanza</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Hisense</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Indesit</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Indesit</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Itimat</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">LG</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">LG</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Midea</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Midea</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Samsung</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Samsung</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Samsung</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Simfer</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Snowcap</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">TCL</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">TCL</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Yasin</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Атлант</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Бирюса</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Витринные холодильники</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Водонагреватели</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Встраиваемые духовки</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Встраиваемые поверхности</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Вытяжки</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Газовые плиты</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Газовые Плиты</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Газовые поверхности</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Диспенсеры и помпы для воды</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">для сухой уборки</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Индукционные плиты</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Комбинированные плиты</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Комбинированные поверхности</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Кондиционеры</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Кресла</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Кровати</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Кровати двухъярусные</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Купить Диван в Бишкеке</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Купить Мебель в Бишкеке недорого - Торговый Центр Табылга</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Купить Холодильник в Бишкеке</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Кухонные гарнитуры</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Кухонные уголки</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Микроволновые печи</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Мини духовки</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Морозильные камеры</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Мультиварки</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Обогреватели</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Однокамерные холодильники</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Плиты</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Полноразмерные посудомоечные машины</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Посудомоечные машины</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Пылесосы</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Спальные гарнитуры</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Стенки мебельные</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Стиральные Машины</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Столы столики и стулья</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Телевизоры</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Техника для кухни</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Техника для приготовления блюд</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Техника для приготовления напитков</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Узкие посудомоечные машины</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Холодильники Side By Side</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Холодильники и морозильные камеры</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Шкафы</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Электрические духовки</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Электрические плиты</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Электрические поверхности</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Электрочайники</Link></li>
                          </ul>
                          <h5 className="Refrigerators-name">
                            <Link to="/product-details">🚗🚗 Лотерея-2027 идёт! 🎁 ВЫИГРАЙТЕ один из двух новых Changan Benben E-Star</Link>
                          </h5>
                        </div>
                      </div>
                      <div className="md:col-start-2 md:row-start-1 lg:col-start-3">
                        <div className="Refrigerators-buy">
                          <div className="Refrigerators-price-tag">0.00<span>сом</span></div>
                          <Link to="/checkout" className="Refrigerators-cart">Купить</Link>
                        </div>
                      </div>
                    </div>
                  </li>

                  <li className="Refrigerators-item">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[28%_44.7%_27.3%]">
                      <div>
                        <Link to="/product-details" className="Refrigerators-thumb is-wide">
                          <img src="/images/refrigerators/lottery-kg.jpg" alt="🚗🚗 Лотерея-2027 идёт! 🎁 ВЫИГРАЙТЕ один из двух новых Changan Benben E-Star" />
                          <img src="/images/refrigerators/lottery-ru.jpg" alt="" aria-hidden="true" />
                        </Link>
                      </div>
                      <div className="md:col-span-2 md:row-start-2 lg:col-span-1 lg:col-start-2 lg:row-start-1">
                        <div className="Refrigerators-info">
                          <ul className="Refrigerators-cats">
                            <li><Link to="#">Artel</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Artel</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Artel</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Atlant</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">AUX</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Avangard</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">BEKO</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">BEKO</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">BEKO</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Blesk</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Ferre</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Gree</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Hanza</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Hisense</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Indesit</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Indesit</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Itimat</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">LG</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">LG</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Midea</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Midea</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Samsung</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Samsung</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Samsung</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Simfer</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Snowcap</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">TCL</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">TCL</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Yasin</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Атлант</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Бирюса</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Витринные холодильники</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Водонагреватели</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Встраиваемые духовки</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Встраиваемые поверхности</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Вытяжки</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Газовые плиты</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Газовые Плиты</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Газовые поверхности</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Диспенсеры и помпы для воды</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">для сухой уборки</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Индукционные плиты</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Комбинированные плиты</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Комбинированные поверхности</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Кондиционеры</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Кресла</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Кровати</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Кровати двухъярусные</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Купить Диван в Бишкеке</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Купить Мебель в Бишкеке недорого - Торговый Центр Табылга</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Купить Холодильник в Бишкеке</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Кухонные гарнитуры</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Кухонные уголки</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Микроволновые печи</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Мини духовки</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Морозильные камеры</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Мультиварки</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Обогреватели</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Однокамерные холодильники</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Плиты</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Полноразмерные посудомоечные машины</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Посудомоечные машины</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Пылесосы</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Спальные гарнитуры</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Стенки мебельные</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Стиральные Машины</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Столы столики и стулья</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Телевизоры</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Техника для кухни</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Техника для приготовления блюд</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Техника для приготовления напитков</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Узкие посудомоечные машины</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Холодильники Side By Side</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Холодильники и морозильные камеры</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Шкафы</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Электрические духовки</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Электрические плиты</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Электрические поверхности</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Электрочайники</Link></li>
                          </ul>
                          <h5 className="Refrigerators-name">
                            <Link to="/product-details">🚗🚗 Лотерея-2027 идёт! 🎁 ВЫИГРАЙТЕ один из двух новых Changan Benben E-Star</Link>
                          </h5>
                        </div>
                      </div>
                      <div className="md:col-start-2 md:row-start-1 lg:col-start-3">
                        <div className="Refrigerators-buy">
                          <div className="Refrigerators-price-tag">0.00<span>сом</span></div>
                          <Link to="/checkout" className="Refrigerators-cart">Купить</Link>
                        </div>
                      </div>
                    </div>
                  </li>

                  <li className="Refrigerators-item">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[28%_44.7%_27.3%]">
                      <div>
                        <Link to="/product-details" className="Refrigerators-thumb">
                          <img src="/images/refrigerators/konka-134-1.jpg" alt="Холодильник двухкамерный Konka 134 литра" />
                          <img src="/images/refrigerators/konka-134-2.jpg" alt="" aria-hidden="true" />
                        </Link>
                      </div>
                      <div className="md:col-span-2 md:row-start-2 lg:col-span-1 lg:col-start-2 lg:row-start-1">
                        <div className="Refrigerators-info">
                          <ul className="Refrigerators-cats">
                            <li><Link to="#">Купить Холодильник в Бишкеке</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Отдел бытовой техники Г-6</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Техника для кухни</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Холодильники и морозильные камеры</Link></li>
                          </ul>
                          <h5 className="Refrigerators-name">
                            <Link to="/product-details">Холодильник двухкамерный Konka 134 литра</Link>
                          </h5>
                        </div>
                      </div>
                      <div className="md:col-start-2 md:row-start-1 lg:col-start-3">
                        <div className="Refrigerators-buy">
                          <span className="Refrigerators-badge">Скидка</span>
                          <div className="Refrigerators-price-tag">
                            <del>20,000.00<span>сом</span></del>
                            <ins>16,000.00<span>сом</span> – 18,000.00<span>сом</span></ins>
                          </div>
                          <Link to="/checkout" className="Refrigerators-cart">
                            <i className="fas fa-shopping-cart"></i>
                            Купить
                          </Link>
                        </div>
                      </div>
                    </div>
                  </li>

                  <li className="Refrigerators-item">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[28%_44.7%_27.3%]">
                      <div>
                        <Link to="/product-details" className="Refrigerators-thumb">
                          <img src="/images/refrigerators/ovio-275-1.jpg" alt="Холодильник двухкамерный OViO 275 литров" />
                          <img src="/images/refrigerators/ovio-275-2.jpg" alt="" aria-hidden="true" />
                        </Link>
                      </div>
                      <div className="md:col-span-2 md:row-start-2 lg:col-span-1 lg:col-start-2 lg:row-start-1">
                        <div className="Refrigerators-info">
                          <ul className="Refrigerators-cats">
                            <li><Link to="#">Tehno Live Б-2</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Купить Холодильник в Бишкеке</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Техника для кухни</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Холодильники и морозильные камеры</Link></li>
                          </ul>
                          <h5 className="Refrigerators-name">
                            <Link to="/product-details">Холодильник двухкамерный OViO 275 литров</Link>
                          </h5>
                        </div>
                      </div>
                      <div className="md:col-start-2 md:row-start-1 lg:col-start-3">
                        <div className="Refrigerators-buy">
                          <span className="Refrigerators-badge">Скидка</span>
                          <div className="Refrigerators-price-tag">
                            <del>34,000.00<span>сом</span></del>
                            <ins>30,000.00<span>сом</span> – 32,000.00<span>сом</span></ins>
                          </div>
                          <Link to="/checkout" className="Refrigerators-cart">
                            <i className="fas fa-shopping-cart"></i>
                            Купить
                          </Link>
                        </div>
                      </div>
                    </div>
                  </li>

                  <li className="Refrigerators-item">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[28%_44.7%_27.3%]">
                      <div>
                        <Link to="/product-details" className="Refrigerators-thumb">
                          <img src="/images/refrigerators/beko-406-1.jpg" alt="Холодильник двухкамерный BEKO 406 литров" />
                          <img src="/images/refrigerators/beko-406-2.jpg" alt="" aria-hidden="true" />
                        </Link>
                      </div>
                      <div className="md:col-span-2 md:row-start-2 lg:col-span-1 lg:col-start-2 lg:row-start-1">
                        <div className="Refrigerators-info">
                          <ul className="Refrigerators-cats">
                            <li><Link to="#">BEKO</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Купить Холодильник в Бишкеке</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Техника для кухни</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Фирменный салон BEKO З-1-10</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Холодильники и морозильные камеры</Link></li>
                          </ul>
                          <h5 className="Refrigerators-name">
                            <Link to="/product-details">Холодильник двухкамерный BEKO 406 литров</Link>
                          </h5>
                        </div>
                      </div>
                      <div className="md:col-start-2 md:row-start-1 lg:col-start-3">
                        <div className="Refrigerators-buy">
                          <span className="Refrigerators-badge">Скидка</span>
                          <div className="Refrigerators-price-tag">
                            <del>88,000.00<span>сом</span></del>
                            <ins>78,000.00<span>сом</span> – 86,000.00<span>сом</span></ins>
                          </div>
                          <Link to="/checkout" className="Refrigerators-cart">
                            <i className="fas fa-shopping-cart"></i>
                            Купить
                          </Link>
                        </div>
                      </div>
                    </div>
                  </li>

                  <li className="Refrigerators-item">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[28%_44.7%_27.3%]">
                      <div>
                        <Link to="/product-details" className="Refrigerators-thumb">
                          <img src="/images/refrigerators/midea-531-1.jpg" alt="Холодильник двухкамерный Midea 531 литр" />
                          <img src="/images/refrigerators/midea-531-2.jpg" alt="" aria-hidden="true" />
                        </Link>
                      </div>
                      <div className="md:col-span-2 md:row-start-2 lg:col-span-1 lg:col-start-2 lg:row-start-1">
                        <div className="Refrigerators-info">
                          <ul className="Refrigerators-cats">
                            <li><Link to="#">Midea</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Бытовая техника LG/Hitachi Б-4-5-6</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Купить Холодильник в Бишкеке</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Техника для кухни</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Холодильники и морозильные камеры</Link></li>
                          </ul>
                          <h5 className="Refrigerators-name">
                            <Link to="/product-details">Холодильник двухкамерный Midea 531 литр</Link>
                          </h5>
                        </div>
                      </div>
                      <div className="md:col-start-2 md:row-start-1 lg:col-start-3">
                        <div className="Refrigerators-buy">
                          <span className="Refrigerators-badge">Скидка</span>
                          <div className="Refrigerators-price-tag">
                            <del>102,000.00<span>сом</span></del>
                            <ins>92,000.00<span>сом</span> – 100,000.00<span>сом</span></ins>
                          </div>
                          <Link to="/checkout" className="Refrigerators-cart">
                            <i className="fas fa-shopping-cart"></i>
                            Купить
                          </Link>
                        </div>
                      </div>
                    </div>
                  </li>

                  <li className="Refrigerators-item">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[28%_44.7%_27.3%]">
                      <div>
                        <Link to="/product-details" className="Refrigerators-thumb">
                          <img src="/images/refrigerators/konka-422-1.jpg" alt="Холодильник двухкамерный Konka 422 литра" />
                          <img src="/images/refrigerators/konka-422-2.jpg" alt="" aria-hidden="true" />
                        </Link>
                      </div>
                      <div className="md:col-span-2 md:row-start-2 lg:col-span-1 lg:col-start-2 lg:row-start-1">
                        <div className="Refrigerators-info">
                          <ul className="Refrigerators-cats">
                            <li><Link to="#">Бытовая техника LG/Hitachi Б-4-5-6</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Купить Холодильник в Бишкеке</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Техника для кухни</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Холодильники и морозильные камеры</Link></li>
                          </ul>
                          <h5 className="Refrigerators-name">
                            <Link to="/product-details">Холодильник двухкамерный Konka 422 литра</Link>
                          </h5>
                        </div>
                      </div>
                      <div className="md:col-start-2 md:row-start-1 lg:col-start-3">
                        <div className="Refrigerators-buy">
                          <span className="Refrigerators-badge">Скидка</span>
                          <div className="Refrigerators-price-tag">
                            <del>59,000.00<span>сом</span></del>
                            <ins>49,000.00<span>сом</span> – 57,000.00<span>сом</span></ins>
                          </div>
                          <Link to="/checkout" className="Refrigerators-cart">
                            <i className="fas fa-shopping-cart"></i>
                            Купить
                          </Link>
                        </div>
                      </div>
                    </div>
                  </li>

                  <li className="Refrigerators-item">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[28%_44.7%_27.3%]">
                      <div>
                        <Link to="/product-details" className="Refrigerators-thumb">
                          <img src="/images/refrigerators/artel-350-a-1.jpg" alt="Холодильник двухкамерный Artel 350 литров" />
                          <img src="/images/refrigerators/artel-350-a-2.jpg" alt="" aria-hidden="true" />
                        </Link>
                      </div>
                      <div className="md:col-span-2 md:row-start-2 lg:col-span-1 lg:col-start-2 lg:row-start-1">
                        <div className="Refrigerators-info">
                          <ul className="Refrigerators-cats">
                            <li><Link to="#">Artel</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Бытовая техника "Азиз" В-1-2, Г-3</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Купить Холодильник в Бишкеке</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Техника для кухни</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Холодильники и морозильные камеры</Link></li>
                          </ul>
                          <h5 className="Refrigerators-name">
                            <Link to="/product-details">Холодильник двухкамерный Artel 350 литров</Link>
                          </h5>
                        </div>
                      </div>
                      <div className="md:col-start-2 md:row-start-1 lg:col-start-3">
                        <div className="Refrigerators-buy">
                          <span className="Refrigerators-badge">Скидка</span>
                          <div className="Refrigerators-price-tag">
                            <del>55,000.00<span>сом</span></del>
                            <ins>45,000.00<span>сом</span> – 53,000.00<span>сом</span></ins>
                          </div>
                          <Link to="/checkout" className="Refrigerators-cart">
                            <i className="fas fa-shopping-cart"></i>
                            Купить
                          </Link>
                        </div>
                      </div>
                    </div>
                  </li>

                  <li className="Refrigerators-item">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[28%_44.7%_27.3%]">
                      <div>
                        <Link to="/product-details" className="Refrigerators-thumb">
                          <img src="/images/refrigerators/ovio-387-1.jpg" alt="Холодильник двухкамерный OViO 387 литров" />
                          <img src="/images/refrigerators/ovio-387-2.jpg" alt="" aria-hidden="true" />
                        </Link>
                      </div>
                      <div className="md:col-span-2 md:row-start-2 lg:col-span-1 lg:col-start-2 lg:row-start-1">
                        <div className="Refrigerators-info">
                          <ul className="Refrigerators-cats">
                            <li><Link to="#">Бытовая техника "Азиз" В-1-2, Г-3</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Купить Холодильник в Бишкеке</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Техника для кухни</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Холодильники и морозильные камеры</Link></li>
                          </ul>
                          <h5 className="Refrigerators-name">
                            <Link to="/product-details">Холодильник двухкамерный OViO 387 литров</Link>
                          </h5>
                        </div>
                      </div>
                      <div className="md:col-start-2 md:row-start-1 lg:col-start-3">
                        <div className="Refrigerators-buy">
                          <span className="Refrigerators-badge">Скидка</span>
                          <div className="Refrigerators-price-tag">
                            <del>53,000.00<span>сом</span></del>
                            <ins>43,000.00<span>сом</span> – 51,000.00<span>сом</span></ins>
                          </div>
                          <Link to="/checkout" className="Refrigerators-cart">
                            <i className="fas fa-shopping-cart"></i>
                            Купить
                          </Link>
                        </div>
                      </div>
                    </div>
                  </li>

                  <li className="Refrigerators-item">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[28%_44.7%_27.3%]">
                      <div>
                        <Link to="/product-details" className="Refrigerators-thumb">
                          <img src="/images/refrigerators/avest-351-1.jpg" alt="Холодильник двухкамерный Avest 351 литр" />
                          <img src="/images/refrigerators/avest-351-2.jpg" alt="" aria-hidden="true" />
                        </Link>
                      </div>
                      <div className="md:col-span-2 md:row-start-2 lg:col-span-1 lg:col-start-2 lg:row-start-1">
                        <div className="Refrigerators-info">
                          <ul className="Refrigerators-cats">
                            <li><Link to="#">Avest</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Бытовая техника "Азиз" В-1-2, Г-3</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Купить Холодильник в Бишкеке</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Техника для кухни</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Холодильники и морозильные камеры</Link></li>
                          </ul>
                          <h5 className="Refrigerators-name">
                            <Link to="/product-details">Холодильник двухкамерный Avest 351 литр</Link>
                          </h5>
                        </div>
                      </div>
                      <div className="md:col-start-2 md:row-start-1 lg:col-start-3">
                        <div className="Refrigerators-buy">
                          <span className="Refrigerators-badge">Скидка</span>
                          <div className="Refrigerators-price-tag">
                            <del>51,000.00<span>сом</span></del>
                            <ins>41,000.00<span>сом</span> – 49,000.00<span>сом</span></ins>
                          </div>
                          <Link to="/checkout" className="Refrigerators-cart">
                            <i className="fas fa-shopping-cart"></i>
                            Купить
                          </Link>
                        </div>
                      </div>
                    </div>
                  </li>

                  <li className="Refrigerators-item">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[28%_44.7%_27.3%]">
                      <div>
                        <Link to="/product-details" className="Refrigerators-thumb">
                          <img src="/images/refrigerators/artel-350-b-1.jpg" alt="Холодильник двухкамерный Artel 350 литров" />
                          <img src="/images/refrigerators/artel-350-b-2.jpg" alt="" aria-hidden="true" />
                        </Link>
                      </div>
                      <div className="md:col-span-2 md:row-start-2 lg:col-span-1 lg:col-start-2 lg:row-start-1">
                        <div className="Refrigerators-info">
                          <ul className="Refrigerators-cats">
                            <li><Link to="#">Дом хозяйки А-13-14</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Купить Холодильник в Бишкеке</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Техника для кухни</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Холодильники и морозильные камеры</Link></li>
                          </ul>
                          <h5 className="Refrigerators-name">
                            <Link to="/product-details">Холодильник двухкамерный Artel 350 литров</Link>
                          </h5>
                        </div>
                      </div>
                      <div className="md:col-start-2 md:row-start-1 lg:col-start-3">
                        <div className="Refrigerators-buy">
                          <span className="Refrigerators-badge">Скидка</span>
                          <div className="Refrigerators-price-tag">
                            <del>55,000.00<span>сом</span></del>
                            <ins>45,000.00<span>сом</span> – 53,000.00<span>сом</span></ins>
                          </div>
                          <Link to="/checkout" className="Refrigerators-cart">
                            <i className="fas fa-shopping-cart"></i>
                            Купить
                          </Link>
                        </div>
                      </div>
                    </div>
                  </li>

                  <li className="Refrigerators-item">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[28%_44.7%_27.3%]">
                      <div>
                        <Link to="/product-details" className="Refrigerators-thumb">
                          <img src="/images/refrigerators/artel-265-1.jpg" alt="Холодильник двухкамерный Artel 265 литров" />
                          <img src="/images/refrigerators/artel-265-2.jpg" alt="" aria-hidden="true" />
                        </Link>
                      </div>
                      <div className="md:col-span-2 md:row-start-2 lg:col-span-1 lg:col-start-2 lg:row-start-1">
                        <div className="Refrigerators-info">
                          <ul className="Refrigerators-cats">
                            <li><Link to="#">Дом хозяйки А-13-14</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Купить Холодильник в Бишкеке</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Техника для кухни</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Холодильники и морозильные камеры</Link></li>
                          </ul>
                          <h5 className="Refrigerators-name">
                            <Link to="/product-details">Холодильник двухкамерный Artel 265 литров</Link>
                          </h5>
                        </div>
                      </div>
                      <div className="md:col-start-2 md:row-start-1 lg:col-start-3">
                        <div className="Refrigerators-buy">
                          <span className="Refrigerators-badge">Скидка</span>
                          <div className="Refrigerators-price-tag">
                            <del>38,000.00<span>сом</span></del>
                            <ins>34,000.00<span>сом</span> – 36,000.00<span>сом</span></ins>
                          </div>
                          <Link to="/checkout" className="Refrigerators-cart">
                            <i className="fas fa-shopping-cart"></i>
                            Купить
                          </Link>
                        </div>
                      </div>
                    </div>
                  </li>

                  <li className="Refrigerators-item">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[28%_44.7%_27.3%]">
                      <div>
                        <Link to="/product-details" className="Refrigerators-thumb">
                          <img src="/images/refrigerators/gorenje-324-1.jpg" alt="Холодильник двухкамерный Gorenje 324 литра" />
                          <img src="/images/refrigerators/gorenje-324-2.jpg" alt="" aria-hidden="true" />
                        </Link>
                      </div>
                      <div className="md:col-span-2 md:row-start-2 lg:col-span-1 lg:col-start-2 lg:row-start-1">
                        <div className="Refrigerators-info">
                          <ul className="Refrigerators-cats">
                            <li><Link to="#">Texno Amigo Г-8-9</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Купить Холодильник в Бишкеке</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Техника для кухни</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Холодильники и морозильные камеры</Link></li>
                          </ul>
                          <h5 className="Refrigerators-name">
                            <Link to="/product-details">Холодильник двухкамерный Gorenje 324 литра</Link>
                          </h5>
                        </div>
                      </div>
                      <div className="md:col-start-2 md:row-start-1 lg:col-start-3">
                        <div className="Refrigerators-buy">
                          <span className="Refrigerators-badge">Скидка</span>
                          <div className="Refrigerators-price-tag">
                            <del>52,000.00<span>сом</span></del>
                            <ins>42,000.00<span>сом</span> – 50,000.00<span>сом</span></ins>
                          </div>
                          <Link to="/checkout" className="Refrigerators-cart">
                            <i className="fas fa-shopping-cart"></i>
                            Купить
                          </Link>
                        </div>
                      </div>
                    </div>
                  </li>

                  <li className="Refrigerators-item">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[28%_44.7%_27.3%]">
                      <div>
                        <Link to="/product-details" className="Refrigerators-thumb">
                          <img src="/images/refrigerators/hisense-456-1.jpg" alt="Холодильник двухкамерный Hisense 456 литров" />
                          <img src="/images/refrigerators/hisense-456-2.jpg" alt="" aria-hidden="true" />
                        </Link>
                      </div>
                      <div className="md:col-span-2 md:row-start-2 lg:col-span-1 lg:col-start-2 lg:row-start-1">
                        <div className="Refrigerators-info">
                          <ul className="Refrigerators-cats">
                            <li><Link to="#">Texno Amigo Г-8-9</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Купить Холодильник в Бишкеке</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Техника для кухни</Link><span>,&nbsp;</span></li>
                            <li><Link to="#">Холодильники и морозильные камеры</Link></li>
                          </ul>
                          <h5 className="Refrigerators-name">
                            <Link to="/product-details">Холодильник двухкамерный Hisense 456 литров</Link>
                          </h5>
                        </div>
                      </div>
                      <div className="md:col-start-2 md:row-start-1 lg:col-start-3">
                        <div className="Refrigerators-buy">
                          <span className="Refrigerators-badge">Скидка</span>
                          <div className="Refrigerators-price-tag">
                            <del>78,000.00<span>сом</span></del>
                            <ins>68,000.00<span>сом</span> – 76,000.00<span>сом</span></ins>
                          </div>
                          <Link to="/checkout" className="Refrigerators-cart">
                            <i className="fas fa-shopping-cart"></i>
                            Купить
                          </Link>
                        </div>
                      </div>
                    </div>
                  </li>
                </ul>

                <nav className="Refrigerators-pagination" aria-label="Pagination">
                  <span className="Refrigerators-page is-current" aria-current="page">1</span>
                  <Link to="#" className="Refrigerators-page">2</Link>
                  <Link to="#" className="Refrigerators-page">3</Link>
                  <Link to="#" className="Refrigerators-page">4</Link>
                  <span className="Refrigerators-page is-dots">…</span>
                  <Link to="#" className="Refrigerators-page">57</Link>
                  <Link to="#" className="Refrigerators-page">58</Link>
                  <Link to="#" className="Refrigerators-page">59</Link>
                  <Link to="#" className="Refrigerators-page is-next">
                    Next
                    <i className="fas fa-angle-right"></i>
                  </Link>
                </nav>
              </div>
            </div>

            <div className="col-span-12 md:col-span-3 md:col-start-1 md:row-start-1">
              <aside className="Refrigerators-sidebar">
                <form className="Refrigerators-filter" onSubmit={(event) => event.preventDefault()}>
                  <div className="Refrigerators-filter-group">
                    <button type="button" className="Refrigerators-filter-title" onClick={() => toggleGroup("price")}>
                      <span>Цена</span>
                      <i className={closed.price ? "fas fa-plus" : "fas fa-minus"}></i>
                    </button>
                    {!closed.price && (
                      <div className="Refrigerators-price">
                        <div className="Refrigerators-price-track">
                          <span
                            className="Refrigerators-price-range"
                            style={{
                              left: (priceMin / priceLimit) * 100 + "%",
                              right: 100 - (priceMax / priceLimit) * 100 + "%",
                            }}
                          ></span>
                          <input type="range" min="0" max={priceLimit} step={priceStep} value={priceMin} onChange={changeMin} aria-label="Минимальная цена" />
                          <input type="range" min="0" max={priceLimit} step={priceStep} value={priceMax} onChange={changeMax} aria-label="Максимальная цена" />
                        </div>
                        <div className="Refrigerators-price-values">
                          <span>сом</span>
                          <span>{priceMin}</span>
                          <span className="Refrigerators-price-dash">-</span>
                          <span>{priceMax}</span>
                        </div>
                      </div>
                    )}
                  </div>
                  
                  <div className="Refrigerators-filter-group">
                    <button type="button" className="Refrigerators-filter-title" onClick={() => toggleGroup("brand")}>
                      <span>Брэнд</span>
                      <i className={closed.brand ? "fas fa-plus" : "fas fa-minus"}></i>
                    </button>
                    {!closed.brand && (
                      <ul className="Refrigerators-filter-list">
                        <li><label><input type="checkbox" /><span>Ardesto</span></label></li>
                        <li><label><input type="checkbox" /><span>ARG</span></label></li>
                        <li><label><input type="checkbox" /><span>Artel</span></label></li>
                        <li><label><input type="checkbox" /><span>Atlant</span></label></li>
                        <li><label><input type="checkbox" /><span>Avangard</span></label></li>
                        <li><label><input type="checkbox" /><span>Avest</span></label></li>
                        <li><label><input type="checkbox" /><span>BEKO</span></label></li>
                        <li><label><input type="checkbox" /><span>Blesk</span></label></li>
                        <li><label><input type="checkbox" /><span>BOSCH</span></label></li>
                        <li><label><input type="checkbox" /><span>Candy</span></label></li>
                        <li><label><input type="checkbox" /><span>changer</span></label></li>
                        <li><label><input type="checkbox" /><span>CHIQ</span></label></li>
                        <li><label><input type="checkbox" /><span>Dauscher</span></label></li>
                        <li><label><input type="checkbox" /><span>De Point</span></label></li>
                        <li><label><input type="checkbox" /><span>Electrofrost</span></label></li>
                        <li><label><input type="checkbox" /><span>FAR</span></label></li>
                        <li><label><input type="checkbox" /><span>Ferre</span></label></li>
                        <li><label><input type="checkbox" /><span>Gorenje</span></label></li>
                        <li><label><input type="checkbox" /><span>Grand</span></label></li>
                        <li><label><input type="checkbox" /><span>Haier</span></label></li>
                        <li><label><input type="checkbox" /><span>Hansa</span></label></li>
                        <li><label><input type="checkbox" /><span>Hisense</span></label></li>
                        <li><label><input type="checkbox" /><span>Hitachi</span></label></li>
                        <li><label><input type="checkbox" /><span>Hoover</span></label></li>
                        <li><label><input type="checkbox" /><span>Indesit</span></label></li>
                        <li><label><input type="checkbox" /><span>KEG</span></label></li>
                        <li><label><input type="checkbox" /><span>Konka</span></label></li>
                        <li><label><input type="checkbox" /><span>Korting</span></label></li>
                        <li><label><input type="checkbox" /><span>LG</span></label></li>
                        <li><label><input type="checkbox" /><span>Midea</span></label></li>
                        <li><label><input type="checkbox" /><span>Neo</span></label></li>
                        <li><label><input type="checkbox" /><span>Pozis</span></label></li>
                        <li><label><input type="checkbox" /><span>Premier</span></label></li>
                        <li><label><input type="checkbox" /><span>Samsung</span></label></li>
                        <li><label><input type="checkbox" /><span>Schaub Lorenz</span></label></li>
                        <li><label><input type="checkbox" /><span>Shivaki</span></label></li>
                        <li><label><input type="checkbox" /><span>Simens</span></label></li>
                        <li><label><input type="checkbox" /><span>Snowcap</span></label></li>
                        <li><label><input type="checkbox" /><span>Toshiba</span></label></li>
                        <li><label><input type="checkbox" /><span>uzFresh</span></label></li>
                        <li><label><input type="checkbox" /><span>Vesta</span></label></li>
                        <li><label><input type="checkbox" /><span>Vestel</span></label></li>
                        <li><label><input type="checkbox" /><span>Volto</span></label></li>
                        <li><label><input type="checkbox" /><span>VOX</span></label></li>
                        <li><label><input type="checkbox" /><span>Бирюса</span></label></li>
                        <li><label><input type="checkbox" /><span>Морозко</span></label></li>
                      </ul>
                    )}
                  </div>
                  
                  <div className="Refrigerators-filter-group">
                    <button type="button" className="Refrigerators-filter-title" onClick={() => toggleGroup("type")}>
                      <span>Вид</span>
                      <i className={closed.type ? "fas fa-plus" : "fas fa-minus"}></i>
                    </button>
                    {!closed.type && (
                      <ul className="Refrigerators-filter-list">
                        <li><label><input type="checkbox" /><span>side-by-side</span></label></li>
                        <li><label><input type="checkbox" /><span>витринный</span></label></li>
                        <li><label><input type="checkbox" /><span>двухкамерный</span></label></li>
                        <li><label><input type="checkbox" /><span>однокамерный</span></label></li>
                        <li><label><input type="checkbox" /><span>трехкамерный</span></label></li>
                      </ul>
                    )}
                  </div>
                  
                  <div className="Refrigerators-filter-group">
                    <button type="button" className="Refrigerators-filter-title" onClick={() => toggleGroup("volume")}>
                      <span>Объем камеры</span>
                      <i className={closed.volume ? "fas fa-plus" : "fas fa-minus"}></i>
                    </button>
                    {!closed.volume && (
                      <ul className="Refrigerators-filter-list">
                        <li><label><input type="checkbox" /><span>100</span></label></li>
                        <li><label><input type="checkbox" /><span>102</span></label></li>
                        <li><label><input type="checkbox" /><span>103</span></label></li>
                        <li><label><input type="checkbox" /><span>117</span></label></li>
                        <li><label><input type="checkbox" /><span>118</span></label></li>
                        <li><label><input type="checkbox" /><span>125</span></label></li>
                        <li><label><input type="checkbox" /><span>127</span></label></li>
                        <li><label><input type="checkbox" /><span>133</span></label></li>
                        <li><label><input type="checkbox" /><span>135</span></label></li>
                        <li><label><input type="checkbox" /><span>139</span></label></li>
                        <li><label><input type="checkbox" /><span>142</span></label></li>
                        <li><label><input type="checkbox" /><span>149</span></label></li>
                        <li><label><input type="checkbox" /><span>150</span></label></li>
                        <li><label><input type="checkbox" /><span>157</span></label></li>
                        <li><label><input type="checkbox" /><span>160</span></label></li>
                        <li><label><input type="checkbox" /><span>165</span></label></li>
                        <li><label><input type="checkbox" /><span>166</span></label></li>
                        <li><label><input type="checkbox" /><span>167</span></label></li>
                        <li><label><input type="checkbox" /><span>168</span></label></li>
                        <li><label><input type="checkbox" /><span>170</span></label></li>
                        <li><label><input type="checkbox" /><span>173</span></label></li>
                        <li><label><input type="checkbox" /><span>175</span></label></li>
                        <li><label><input type="checkbox" /><span>180</span></label></li>
                        <li><label><input type="checkbox" /><span>184</span></label></li>
                        <li><label><input type="checkbox" /><span>185</span></label></li>
                        <li><label><input type="checkbox" /><span>204</span></label></li>
                        <li><label><input type="checkbox" /><span>205</span></label></li>
                        <li><label><input type="checkbox" /><span>208</span></label></li>
                        <li><label><input type="checkbox" /><span>211</span></label></li>
                        <li><label><input type="checkbox" /><span>212</span></label></li>
                        <li><label><input type="checkbox" /><span>216</span></label></li>
                        <li><label><input type="checkbox" /><span>217</span></label></li>
                        <li><label><input type="checkbox" /><span>218</span></label></li>
                        <li><label><input type="checkbox" /><span>223</span></label></li>
                        <li><label><input type="checkbox" /><span>225</span></label></li>
                        <li><label><input type="checkbox" /><span>227</span></label></li>
                        <li><label><input type="checkbox" /><span>228</span></label></li>
                        <li><label><input type="checkbox" /><span>230</span></label></li>
                        <li><label><input type="checkbox" /><span>234</span></label></li>
                        <li><label><input type="checkbox" /><span>238</span></label></li>
                        <li><label><input type="checkbox" /><span>240</span></label></li>
                        <li><label><input type="checkbox" /><span>241</span></label></li>
                        <li><label><input type="checkbox" /><span>242</span></label></li>
                        <li><label><input type="checkbox" /><span>243</span></label></li>
                        <li><label><input type="checkbox" /><span>245</span></label></li>
                        <li><label><input type="checkbox" /><span>247</span></label></li>
                        <li><label><input type="checkbox" /><span>248</span></label></li>
                        <li><label><input type="checkbox" /><span>250</span></label></li>
                        <li><label><input type="checkbox" /><span>255</span></label></li>
                        <li><label><input type="checkbox" /><span>256</span></label></li>
                        <li><label><input type="checkbox" /><span>259</span></label></li>
                        <li><label><input type="checkbox" /><span>260</span></label></li>
                        <li><label><input type="checkbox" /><span>261</span></label></li>
                        <li><label><input type="checkbox" /><span>262</span></label></li>
                        <li><label><input type="checkbox" /><span>263</span></label></li>
                        <li><label><input type="checkbox" /><span>264</span></label></li>
                        <li><label><input type="checkbox" /><span>265</span></label></li>
                        <li><label><input type="checkbox" /><span>268</span></label></li>
                        <li><label><input type="checkbox" /><span>269</span></label></li>
                        <li><label><input type="checkbox" /><span>270</span></label></li>
                        <li><label><input type="checkbox" /><span>272</span></label></li>
                        <li><label><input type="checkbox" /><span>273</span></label></li>
                        <li><label><input type="checkbox" /><span>275</span></label></li>
                        <li><label><input type="checkbox" /><span>278</span></label></li>
                        <li><label><input type="checkbox" /><span>280</span></label></li>
                        <li><label><input type="checkbox" /><span>285</span></label></li>
                        <li><label><input type="checkbox" /><span>286</span></label></li>
                        <li><label><input type="checkbox" /><span>287</span></label></li>
                        <li><label><input type="checkbox" /><span>288</span></label></li>
                        <li><label><input type="checkbox" /><span>290</span></label></li>
                        <li><label><input type="checkbox" /><span>291</span></label></li>
                        <li><label><input type="checkbox" /><span>292</span></label></li>
                        <li><label><input type="checkbox" /><span>293</span></label></li>
                        <li><label><input type="checkbox" /><span>294</span></label></li>
                        <li><label><input type="checkbox" /><span>295</span></label></li>
                        <li><label><input type="checkbox" /><span>296</span></label></li>
                        <li><label><input type="checkbox" /><span>298</span></label></li>
                        <li><label><input type="checkbox" /><span>300</span></label></li>
                        <li><label><input type="checkbox" /><span>301</span></label></li>
                        <li><label><input type="checkbox" /><span>302</span></label></li>
                        <li><label><input type="checkbox" /><span>303</span></label></li>
                        <li><label><input type="checkbox" /><span>305</span></label></li>
                        <li><label><input type="checkbox" /><span>306</span></label></li>
                        <li><label><input type="checkbox" /><span>308</span></label></li>
                        <li><label><input type="checkbox" /><span>309</span></label></li>
                        <li><label><input type="checkbox" /><span>310</span></label></li>
                        <li><label><input type="checkbox" /><span>311</span></label></li>
                        <li><label><input type="checkbox" /><span>314</span></label></li>
                        <li><label><input type="checkbox" /><span>315</span></label></li>
                        <li><label><input type="checkbox" /><span>316</span></label></li>
                        <li><label><input type="checkbox" /><span>317</span></label></li>
                        <li><label><input type="checkbox" /><span>318</span></label></li>
                        <li><label><input type="checkbox" /><span>320</span></label></li>
                        <li><label><input type="checkbox" /><span>321</span></label></li>
                        <li><label><input type="checkbox" /><span>322</span></label></li>
                        <li><label><input type="checkbox" /><span>324</span></label></li>
                        <li><label><input type="checkbox" /><span>325</span></label></li>
                        <li><label><input type="checkbox" /><span>328</span></label></li>
                        <li><label><input type="checkbox" /><span>329</span></label></li>
                        <li><label><input type="checkbox" /><span>330</span></label></li>
                        <li><label><input type="checkbox" /><span>331</span></label></li>
                        <li><label><input type="checkbox" /><span>333</span></label></li>
                        <li><label><input type="checkbox" /><span>334</span></label></li>
                        <li><label><input type="checkbox" /><span>335</span></label></li>
                        <li><label><input type="checkbox" /><span>336</span></label></li>
                        <li><label><input type="checkbox" /><span>339</span></label></li>
                        <li><label><input type="checkbox" /><span>340</span></label></li>
                        <li><label><input type="checkbox" /><span>341</span></label></li>
                        <li><label><input type="checkbox" /><span>342</span></label></li>
                        <li><label><input type="checkbox" /><span>344</span></label></li>
                        <li><label><input type="checkbox" /><span>345</span></label></li>
                        <li><label><input type="checkbox" /><span>346</span></label></li>
                        <li><label><input type="checkbox" /><span>347</span></label></li>
                        <li><label><input type="checkbox" /><span>350</span></label></li>
                        <li><label><input type="checkbox" /><span>351</span></label></li>
                        <li><label><input type="checkbox" /><span>356</span></label></li>
                        <li><label><input type="checkbox" /><span>357</span></label></li>
                        <li><label><input type="checkbox" /><span>360</span></label></li>
                        <li><label><input type="checkbox" /><span>363</span></label></li>
                        <li><label><input type="checkbox" /><span>364</span></label></li>
                        <li><label><input type="checkbox" /><span>366</span></label></li>
                        <li><label><input type="checkbox" /><span>367</span></label></li>
                        <li><label><input type="checkbox" /><span>368</span></label></li>
                        <li><label><input type="checkbox" /><span>369</span></label></li>
                        <li><label><input type="checkbox" /><span>370</span></label></li>
                        <li><label><input type="checkbox" /><span>372</span></label></li>
                        <li><label><input type="checkbox" /><span>373</span></label></li>
                        <li><label><input type="checkbox" /><span>378</span></label></li>
                        <li><label><input type="checkbox" /><span>379</span></label></li>
                        <li><label><input type="checkbox" /><span>380</span></label></li>
                        <li><label><input type="checkbox" /><span>384</span></label></li>
                        <li><label><input type="checkbox" /><span>385</span></label></li>
                        <li><label><input type="checkbox" /><span>386</span></label></li>
                        <li><label><input type="checkbox" /><span>388</span></label></li>
                        <li><label><input type="checkbox" /><span>400</span></label></li>
                        <li><label><input type="checkbox" /><span>405</span></label></li>
                        <li><label><input type="checkbox" /><span>410</span></label></li>
                        <li><label><input type="checkbox" /><span>415</span></label></li>
                        <li><label><input type="checkbox" /><span>416</span></label></li>
                        <li><label><input type="checkbox" /><span>419</span></label></li>
                        <li><label><input type="checkbox" /><span>421</span></label></li>
                        <li><label><input type="checkbox" /><span>424</span></label></li>
                        <li><label><input type="checkbox" /><span>429</span></label></li>
                        <li><label><input type="checkbox" /><span>435</span></label></li>
                        <li><label><input type="checkbox" /><span>436</span></label></li>
                        <li><label><input type="checkbox" /><span>450</span></label></li>
                        <li><label><input type="checkbox" /><span>451</span></label></li>
                        <li><label><input type="checkbox" /><span>456</span></label></li>
                        <li><label><input type="checkbox" /><span>457</span></label></li>
                        <li><label><input type="checkbox" /><span>466</span></label></li>
                        <li><label><input type="checkbox" /><span>475</span></label></li>
                        <li><label><input type="checkbox" /><span>485</span></label></li>
                        <li><label><input type="checkbox" /><span>489</span></label></li>
                        <li><label><input type="checkbox" /><span>506</span></label></li>
                        <li><label><input type="checkbox" /><span>507</span></label></li>
                        <li><label><input type="checkbox" /><span>510</span></label></li>
                        <li><label><input type="checkbox" /><span>516</span></label></li>
                        <li><label><input type="checkbox" /><span>520</span></label></li>
                        <li><label><input type="checkbox" /><span>526</span></label></li>
                        <li><label><input type="checkbox" /><span>547</span></label></li>
                        <li><label><input type="checkbox" /><span>550</span></label></li>
                        <li><label><input type="checkbox" /><span>575</span></label></li>
                        <li><label><input type="checkbox" /><span>584</span></label></li>
                        <li><label><input type="checkbox" /><span>587</span></label></li>
                        <li><label><input type="checkbox" /><span>592</span></label></li>
                        <li><label><input type="checkbox" /><span>600</span></label></li>
                        <li><label><input type="checkbox" /><span>641</span></label></li>
                        <li><label><input type="checkbox" /><span>650</span></label></li>
                        <li><label><input type="checkbox" /><span>668</span></label></li>
                        <li><label><input type="checkbox" /><span>80</span></label></li>
                        <li><label><input type="checkbox" /><span>90</span></label></li>
                        <li><label><input type="checkbox" /><span>91</span></label></li>
                        <li><label><input type="checkbox" /><span>92</span></label></li>
                        <li><label><input type="checkbox" /><span>93</span></label></li>
                      </ul>
                    )}
                  </div>
                  
                  <div className="Refrigerators-filter-group">
                    <button type="button" className="Refrigerators-filter-title" onClick={() => toggleGroup("color")}>
                      <span>Цвет</span>
                      <i className={closed.color ? "fas fa-plus" : "fas fa-minus"}></i>
                    </button>
                    {!closed.color && (
                      <ul className="Refrigerators-filter-list">
                        <li><label><input type="checkbox" /><span>бежевый</span></label></li>
                        <li><label><input type="checkbox" /><span>без покраски</span></label></li>
                        <li><label><input type="checkbox" /><span>белый</span></label></li>
                        <li><label><input type="checkbox" /><span>встраиваемый</span></label></li>
                        <li><label><input type="checkbox" /><span>графит</span></label></li>
                        <li><label><input type="checkbox" /><span>зеленый</span></label></li>
                        <li><label><input type="checkbox" /><span>золотистый</span></label></li>
                        <li><label><input type="checkbox" /><span>карбон</span></label></li>
                        <li><label><input type="checkbox" /><span>красный</span></label></li>
                        <li><label><input type="checkbox" /><span>мокрый асфальт</span></label></li>
                        <li><label><input type="checkbox" /><span>молочный</span></label></li>
                        <li><label><input type="checkbox" /><span>оранжевый</span></label></li>
                        <li><label><input type="checkbox" /><span>светло-серый</span></label></li>
                        <li><label><input type="checkbox" /><span>серебристый</span></label></li>
                        <li><label><input type="checkbox" /><span>серый</span></label></li>
                        <li><label><input type="checkbox" /><span>стальной</span></label></li>
                        <li><label><input type="checkbox" /><span>темно-серый</span></label></li>
                        <li><label><input type="checkbox" /><span>титан</span></label></li>
                        <li><label><input type="checkbox" /><span>хамелеон</span></label></li>
                        <li><label><input type="checkbox" /><span>черный</span></label></li>
                      </ul>
                    )}
                  </div>
                  
                  <div className="Refrigerators-filter-group">
                    <button type="button" className="Refrigerators-filter-title" onClick={() => toggleGroup("cooling")}>
                      <span>Система охлаждения</span>
                      <i className={closed.cooling ? "fas fa-plus" : "fas fa-minus"}></i>
                    </button>
                    {!closed.cooling && (
                      <ul className="Refrigerators-filter-list">
                        <li><label><input type="checkbox" /><span>Min FROST</span></label></li>
                        <li><label><input type="checkbox" /><span>No FROST</span></label></li>
                        <li><label><input type="checkbox" /><span>капельная</span></label></li>
                      </ul>
                    )}
                  </div>
                  
                  <div className="Refrigerators-filter-group">
                    <button type="button" className="Refrigerators-filter-title" onClick={() => toggleGroup("finish")}>
                      <span>Фишиншное покрытие</span>
                      <i className={closed.finish ? "fas fa-plus" : "fas fa-minus"}></i>
                    </button>
                    {!closed.finish && (
                      <ul className="Refrigerators-filter-list">
                        <li><label><input type="checkbox" /><span>в полоску</span></label></li>
                        <li><label><input type="checkbox" /><span>графит</span></label></li>
                        <li><label><input type="checkbox" /><span>дверца под дерево</span></label></li>
                        <li><label><input type="checkbox" /><span>матовый</span></label></li>
                        <li><label><input type="checkbox" /><span>мрамор</span></label></li>
                        <li><label><input type="checkbox" /><span>стеклянная дверца</span></label></li>
                        <li><label><input type="checkbox" /><span>темный</span></label></li>
                        <li><label><input type="checkbox" /><span>хромированный</span></label></li>
                      </ul>
                    )}
                  </div>
                  
                  <button type="submit" className="Refrigerators-filter-button">Фильтр</button>
                </form>
              </aside>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Refrigerators;
