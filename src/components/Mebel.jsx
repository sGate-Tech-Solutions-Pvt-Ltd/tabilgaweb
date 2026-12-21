import { useState } from "react";
import { Link } from "react-router";

function Mebel() {
  const [closed, setClosed] = useState({});
  const [priceMin, setPriceMin] = useState(0);
  const [priceMax, setPriceMax] = useState(175000);
  const [showMore, setShowMore] = useState(false);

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
                <Link to="/dvuhkamernye-holodilniki" title="Купить Холодильник в Бишкеке" aria-current="page">Купить Мебель в Бишкеке недорого</Link>
                <span className="ProductDetail-pagecrumbs-separator">»</span>
              </li>
            </ol>
          </nav>
        </div>
      </section>

      <section className="Refrigerators">
        <div className="container">
          <h1 className="Refrigerators-title">Купить Мебель в Бишкеке недорого - Торговый Центр Табылга</h1>

          <div className="grid grid-cols-12">
            <div className="col-span-12 md:col-span-9 md:col-start-4 md:row-start-1">
              <form className="Refsubcate-sort" onSubmit={(event) => event.preventDefault()}>
                <select name="orderby" className="Refsubcate-sort-select" aria-label="Заказ в магазине" defaultValue="date">
                  <option value="date">Свежие объявления</option>
                  <option value="price">По цене (сначала дешевле)</option>
                  <option value="price-desc">По цене (сначала дорогие)</option>
                </select>
                <input type="hidden" name="paged" value="1" />
              </form>

              <div className="Refrigerators-content">
                <ul className="Refsubcate-cats grid grid-cols-3 sm:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-6">
                  <li className="Refsubcate-cat">
                    <Link to="#" className="Refsubcate-cat-link">
                      <img src="https://www.tabilga.kg/wp-content/uploads/2021/04/divany-i-sofy.png" alt="Купить Диван в Бишкеке" width="300" height="300" loading="lazy" />
                      <h2 className="Refsubcate-cat-title">
                        Купить Диван в Бишкеке <mark className="Refsubcate-cat-count">(1827)</mark>
                      </h2>
                    </Link>
                  </li>
                  <li className="Refsubcate-cat">
                    <Link to="#" className="Refsubcate-cat-link">
                      <img src="https://www.tabilga.kg/wp-content/uploads/2021/04/Spalnyye-garnitury.png" alt="Спальные гарнитуры" width="300" height="300" loading="lazy" />
                      <h2 className="Refsubcate-cat-title">
                        Спальные гарнитуры <mark className="Refsubcate-cat-count">(333)</mark>
                      </h2>
                    </Link>
                  </li>
                  <li className="Refsubcate-cat">
                    <Link to="#" className="Refsubcate-cat-link">
                      <img src="https://www.tabilga.kg/wp-content/uploads/2021/04/Stoly-stoliki-i-stulya.png" alt="Столы столики и стулья" width="300" height="300" loading="lazy" />
                      <h2 className="Refsubcate-cat-title">
                        Столы столики и стулья <mark className="Refsubcate-cat-count">(1191)</mark>
                      </h2>
                    </Link>
                  </li>
                  <li className="Refsubcate-cat">
                    <Link to="#" className="Refsubcate-cat-link">
                      <img src="https://www.tabilga.kg/wp-content/uploads/2021/04/kuhonnye-garnitury.png" alt="Кухонные гарнитуры" width="300" height="300" loading="lazy" />
                      <h2 className="Refsubcate-cat-title">
                        Кухонные гарнитуры <mark className="Refsubcate-cat-count">(301)</mark>
                      </h2>
                    </Link>
                  </li>
                  <li className="Refsubcate-cat">
                    <Link to="#" className="Refsubcate-cat-link">
                      <img src="https://www.tabilga.kg/wp-content/uploads/2021/04/Kukhonnyye-ugolki.png" alt="Кухонные уголки" width="300" height="300" loading="lazy" />
                      <h2 className="Refsubcate-cat-title">
                        Кухонные уголки <mark className="Refsubcate-cat-count">(153)</mark>
                      </h2>
                    </Link>
                  </li>
                  <li className="Refsubcate-cat">
                    <Link to="#" className="Refsubcate-cat-link">
                      <img src="https://www.tabilga.kg/wp-content/uploads/2021/04/Kresla.png" alt="Кресла" width="300" height="300" loading="lazy" />
                      <h2 className="Refsubcate-cat-title">
                        Кресла <mark className="Refsubcate-cat-count">(148)</mark>
                      </h2>
                    </Link>
                  </li>
                  <li className="Refsubcate-cat">
                    <Link to="#" className="Refsubcate-cat-link">
                      <img src="https://www.tabilga.kg/wp-content/uploads/2021/04/Krovati-dvukh-yarusnyye.png" alt="Кровати двухъярусные" width="300" height="300" loading="lazy" />
                      <h2 className="Refsubcate-cat-title">
                        Кровати двухъярусные <mark className="Refsubcate-cat-count">(76)</mark>
                      </h2>
                    </Link>
                  </li>
                  <li className="Refsubcate-cat">
                    <Link to="#" className="Refsubcate-cat-link">
                      <img src="https://www.tabilga.kg/wp-content/uploads/2021/04/Krovati.png" alt="Кровати" width="300" height="300" loading="lazy" />
                      <h2 className="Refsubcate-cat-title">
                        Кровати <mark className="Refsubcate-cat-count">(320)</mark>
                      </h2>
                    </Link>
                  </li>
                  <li className="Refsubcate-cat">
                    <Link to="#" className="Refsubcate-cat-link">
                      <img src="https://www.tabilga.kg/wp-content/uploads/2021/04/Stenki-mebelnyye.png" alt="Стенки мебельные" width="300" height="300" loading="lazy" />
                      <h2 className="Refsubcate-cat-title">
                        Стенки мебельные <mark className="Refsubcate-cat-count">(63)</mark>
                      </h2>
                    </Link>
                  </li>
                  <li className="Refsubcate-cat">
                    <Link to="#" className="Refsubcate-cat-link">
                      <img src="https://www.tabilga.kg/wp-content/uploads/2021/04/Shkafy.png" alt="Шкафы" width="300" height="300" loading="lazy" />
                      <h2 className="Refsubcate-cat-title">
                        Шкафы <mark className="Refsubcate-cat-count">(798)</mark>
                      </h2>
                    </Link>
                  </li>
                </ul>

                <ul className="Refsubcate-list">
                  <li className="Refsubcate-item grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[28%_44.5%_27.5%]">
                    <div className="Refsubcate-media">
                      <Link to="/product-details" className="Refsubcate-thumb is-wide">
                        <img src="https://www.tabilga.kg/wp-content/uploads/2026/12/lotereya-2027-4x3-kg.jpg" alt="🚗🚗 Лотерея-2027 идёт! 🎁 ВЫИГРАЙТЕ один из двух новых Changan Benben E-Star" loading="lazy" />
                        <img src="https://www.tabilga.kg/wp-content/uploads/2026/12/lotereya-2027-4x3-ru.jpg" alt="" aria-hidden="true" loading="lazy" />
                      </Link>
                    </div>

                    <div className="Refsubcate-info md:col-span-2 md:row-start-2 lg:col-span-1 lg:col-start-2 lg:row-start-1">
                      <ul className="Refsubcate-tags">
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
                      <h5 className="Refsubcate-name">
                        <Link to="/product-details">🚗🚗 Лотерея-2027 идёт! 🎁 ВЫИГРАЙТЕ один из двух новых Changan Benben E-Star</Link>
                      </h5>
                    </div>

                    <div className="md:col-start-2 md:row-start-1 lg:col-start-3">
                      <div className="Refsubcate-buy">
                        <div className="Refsubcate-price">
                          0.00<span>сом</span>
                        </div>
                        <Link to="/product-details" className="Refsubcate-cart">Купить</Link>
                      </div>
                    </div>
                  </li>
                  <li className="Refsubcate-item grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[28%_44.5%_27.5%]">
                    <div className="Refsubcate-media">
                      <Link to="/product-details" className="Refsubcate-thumb is-wide">
                        <img src="https://www.tabilga.kg/wp-content/uploads/2026/12/lotereya-2027-4x3-kg.jpg" alt="🚗🚗 Лотерея-2027 идёт! 🎁 ВЫИГРАЙТЕ один из двух новых Changan Benben E-Star" loading="lazy" />
                        <img src="https://www.tabilga.kg/wp-content/uploads/2026/12/lotereya-2027-4x3-ru.jpg" alt="" aria-hidden="true" loading="lazy" />
                      </Link>
                    </div>

                    <div className="Refsubcate-info md:col-span-2 md:row-start-2 lg:col-span-1 lg:col-start-2 lg:row-start-1">
                      <ul className="Refsubcate-tags">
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
                      <h5 className="Refsubcate-name">
                        <Link to="/product-details">🚗🚗 Лотерея-2027 идёт! 🎁 ВЫИГРАЙТЕ один из двух новых Changan Benben E-Star</Link>
                      </h5>
                    </div>

                    <div className="md:col-start-2 md:row-start-1 lg:col-start-3">
                      <div className="Refsubcate-buy">
                        <div className="Refsubcate-price">
                          0.00<span>сом</span>
                        </div>
                        <Link to="/product-details" className="Refsubcate-cart">Купить</Link>
                      </div>
                    </div>
                  </li>
                  <li className="Refsubcate-item grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[28%_44.5%_27.5%]">
                    <div className="Refsubcate-media">
                      <Link to="/product-details" className="Refsubcate-thumb is-wide">
                        <img src="https://www.tabilga.kg/wp-content/uploads/2026/12/lotereya-2027-4x3-kg.jpg" alt="🚗🚗 Лотерея-2027 идёт! 🎁 ВЫИГРАЙТЕ один из двух новых Changan Benben E-Star" loading="lazy" />
                        <img src="https://www.tabilga.kg/wp-content/uploads/2026/12/lotereya-2027-4x3-ru.jpg" alt="" aria-hidden="true" loading="lazy" />
                      </Link>
                    </div>

                    <div className="Refsubcate-info md:col-span-2 md:row-start-2 lg:col-span-1 lg:col-start-2 lg:row-start-1">
                      <ul className="Refsubcate-tags">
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
                      <h5 className="Refsubcate-name">
                        <Link to="/product-details">🚗🚗 Лотерея-2027 идёт! 🎁 ВЫИГРАЙТЕ один из двух новых Changan Benben E-Star</Link>
                      </h5>
                    </div>

                    <div className="md:col-start-2 md:row-start-1 lg:col-start-3">
                      <div className="Refsubcate-buy">
                        <div className="Refsubcate-price">
                          0.00<span>сом</span>
                        </div>
                        <Link to="/product-details" className="Refsubcate-cart">Купить</Link>
                      </div>
                    </div>
                  </li>
                  <li className="Refsubcate-item grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[28%_44.5%_27.5%]">
                    <div className="Refsubcate-media">
                      <Link to="/product-details" className="Refsubcate-thumb">
                        <img src="https://www.tabilga.kg/wp-content/uploads/2026/12/Кухонный-гарнитур-Габриэлла-new-1-KY.jpg" alt="Кухонный гарнитур «Габриэлла» (new)" loading="lazy" />
                        <img src="https://www.tabilga.kg/wp-content/uploads/2026/12/Кухонный-гарнитур-Габриэлла-new-2-RU.jpg" alt="" aria-hidden="true" loading="lazy" />
                      </Link>
                    </div>

                    <div className="Refsubcate-info md:col-span-2 md:row-start-2 lg:col-span-1 lg:col-start-2 lg:row-start-1">
                      <ul className="Refsubcate-tags">
                          <li><Link to="#">Альбина мебель Д-2а</Link><span>,&nbsp;</span></li>
                          <li><Link to="#">Купить Мебель в Бишкеке недорого - Торговый Центр Табылга</Link><span>,&nbsp;</span></li>
                          <li><Link to="#">Кухонные гарнитуры</Link></li>
                      </ul>
                      <h5 className="Refsubcate-name">
                        <Link to="/product-details">Кухонный гарнитур «Габриэлла» (new)</Link>
                      </h5>
                    </div>

                    <div className="md:col-start-2 md:row-start-1 lg:col-start-3">
                      <div className="Refsubcate-buy">
                        <span className="Refsubcate-badge">Скидка</span>
                        <div className="Refsubcate-price">
                          <del>95,000.00<span>сом</span></del>
                          <ins>85,000.00<span>сом</span> – 93,000.00<span>сом</span></ins>
                        </div>
                        <Link to="/checkout" className="Refsubcate-cart">Купить</Link>
                      </div>
                    </div>
                  </li>
                  <li className="Refsubcate-item grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[28%_44.5%_27.5%]">
                    <div className="Refsubcate-media">
                      <Link to="/product-details" className="Refsubcate-thumb">
                        <img src="https://www.tabilga.kg/wp-content/uploads/2026/12/Диван-угловой-Дэлано-2026-с-лежаком-1-KY.jpg" alt="Диван угловой «Дэлано» (2026) с лежаком" loading="lazy" />
                        <img src="https://www.tabilga.kg/wp-content/uploads/2026/12/Диван-угловой-Дэлано-2026-с-лежаком-2-RU.jpg" alt="" aria-hidden="true" loading="lazy" />
                      </Link>
                    </div>

                    <div className="Refsubcate-info md:col-span-2 md:row-start-2 lg:col-span-1 lg:col-start-2 lg:row-start-1">
                      <ul className="Refsubcate-tags">
                          <li><Link to="#">Купить Диван в Бишкеке</Link><span>,&nbsp;</span></li>
                          <li><Link to="#">Купить Мебель в Бишкеке недорого - Торговый Центр Табылга</Link><span>,&nbsp;</span></li>
                          <li><Link to="#">Шанс мебель Б-6</Link></li>
                      </ul>
                      <h5 className="Refsubcate-name">
                        <Link to="/product-details">Диван угловой «Дэлано» (2026) с лежаком</Link>
                      </h5>
                    </div>

                    <div className="md:col-start-2 md:row-start-1 lg:col-start-3">
                      <div className="Refsubcate-buy">
                        <span className="Refsubcate-badge">Скидка</span>
                        <div className="Refsubcate-price">
                          <del>39,000.00<span>сом</span></del>
                          <ins>35,000.00<span>сом</span> – 37,000.00<span>сом</span></ins>
                        </div>
                        <Link to="/checkout" className="Refsubcate-cart">Купить</Link>
                      </div>
                    </div>
                  </li>
                  <li className="Refsubcate-item grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[28%_44.5%_27.5%]">
                    <div className="Refsubcate-media">
                      <Link to="/product-details" className="Refsubcate-thumb">
                        <img src="https://www.tabilga.kg/wp-content/uploads/2026/12/Дамский-столик-Вива-2026-1-KY.jpg" alt="Дамский столик «Вива» (2026)" loading="lazy" />
                        <img src="https://www.tabilga.kg/wp-content/uploads/2026/12/Дамский-столик-Вива-2026-2-RU.jpg" alt="" aria-hidden="true" loading="lazy" />
                      </Link>
                    </div>

                    <div className="Refsubcate-info md:col-span-2 md:row-start-2 lg:col-span-1 lg:col-start-2 lg:row-start-1">
                      <ul className="Refsubcate-tags">
                          <li><Link to="#">"Диваны.kg" А-7б</Link><span>,&nbsp;</span></li>
                          <li><Link to="#">Купить Мебель в Бишкеке недорого - Торговый Центр Табылга</Link><span>,&nbsp;</span></li>
                          <li><Link to="#">Столы столики и стулья</Link></li>
                      </ul>
                      <h5 className="Refsubcate-name">
                        <Link to="/product-details">Дамский столик «Вива» (2026)</Link>
                      </h5>
                    </div>

                    <div className="md:col-start-2 md:row-start-1 lg:col-start-3">
                      <div className="Refsubcate-buy">
                        <span className="Refsubcate-badge">Скидка</span>
                        <div className="Refsubcate-price">
                          <del>17,000.00<span>сом</span></del>
                          <ins>13,000.00<span>сом</span> – 15,000.00<span>сом</span></ins>
                        </div>
                        <Link to="/checkout" className="Refsubcate-cart">Купить</Link>
                      </div>
                    </div>
                  </li>
                  <li className="Refsubcate-item grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[28%_44.5%_27.5%]">
                    <div className="Refsubcate-media">
                      <Link to="/product-details" className="Refsubcate-thumb">
                        <img src="https://www.tabilga.kg/wp-content/uploads/2026/12/Стол-со-стульями-Наима-1-KY.jpg" alt="Стол со стульями «Наима»" loading="lazy" />
                        <img src="https://www.tabilga.kg/wp-content/uploads/2026/12/Стол-со-стульями-Наима-2-RU.jpg" alt="" aria-hidden="true" loading="lazy" />
                      </Link>
                    </div>

                    <div className="Refsubcate-info md:col-span-2 md:row-start-2 lg:col-span-1 lg:col-start-2 lg:row-start-1">
                      <ul className="Refsubcate-tags">
                          <li><Link to="#">«Нурлан» мебель Ж-7</Link><span>,&nbsp;</span></li>
                          <li><Link to="#">Купить Мебель в Бишкеке недорого - Торговый Центр Табылга</Link><span>,&nbsp;</span></li>
                          <li><Link to="#">Столы столики и стулья</Link></li>
                      </ul>
                      <h5 className="Refsubcate-name">
                        <Link to="/product-details">Стол со стульями «Наима»</Link>
                      </h5>
                    </div>

                    <div className="md:col-start-2 md:row-start-1 lg:col-start-3">
                      <div className="Refsubcate-buy">
                        <span className="Refsubcate-badge">Скидка</span>
                        <div className="Refsubcate-price">
                          <del>56,000.00<span>сом</span></del>
                          <ins>46,000.00<span>сом</span> – 54,000.00<span>сом</span></ins>
                        </div>
                        <Link to="/checkout" className="Refsubcate-cart">Купить</Link>
                      </div>
                    </div>
                  </li>
                  <li className="Refsubcate-item grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[28%_44.5%_27.5%]">
                    <div className="Refsubcate-media">
                      <Link to="/product-details" className="Refsubcate-thumb">
                        <img src="https://www.tabilga.kg/wp-content/uploads/2026/12/Стол-со-стульями-Йонса-1-KY.jpg" alt="Стол со стульями «Йонса»" loading="lazy" />
                        <img src="https://www.tabilga.kg/wp-content/uploads/2026/12/Стол-со-стульями-Йонса-2-RU.jpg" alt="" aria-hidden="true" loading="lazy" />
                      </Link>
                    </div>

                    <div className="Refsubcate-info md:col-span-2 md:row-start-2 lg:col-span-1 lg:col-start-2 lg:row-start-1">
                      <ul className="Refsubcate-tags">
                          <li><Link to="#">«Нурлан» мебель Ж-7</Link><span>,&nbsp;</span></li>
                          <li><Link to="#">Купить Мебель в Бишкеке недорого - Торговый Центр Табылга</Link><span>,&nbsp;</span></li>
                          <li><Link to="#">Столы столики и стулья</Link></li>
                      </ul>
                      <h5 className="Refsubcate-name">
                        <Link to="/product-details">Стол со стульями «Йонса»</Link>
                      </h5>
                    </div>

                    <div className="md:col-start-2 md:row-start-1 lg:col-start-3">
                      <div className="Refsubcate-buy">
                        <span className="Refsubcate-badge">Скидка</span>
                        <div className="Refsubcate-price">
                          <del>56,000.00<span>сом</span></del>
                          <ins>46,000.00<span>сом</span> – 54,000.00<span>сом</span></ins>
                        </div>
                        <Link to="/checkout" className="Refsubcate-cart">Купить</Link>
                      </div>
                    </div>
                  </li>
                  <li className="Refsubcate-item grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[28%_44.5%_27.5%]">
                    <div className="Refsubcate-media">
                      <Link to="/product-details" className="Refsubcate-thumb">
                        <img src="https://www.tabilga.kg/wp-content/uploads/2026/12/Стол-со-стульями-Наиль-1-KY.jpg" alt="Стол со стульями «Наиль»" loading="lazy" />
                        <img src="https://www.tabilga.kg/wp-content/uploads/2026/12/Стол-со-стульями-Наиль-2-RU.jpg" alt="" aria-hidden="true" loading="lazy" />
                      </Link>
                    </div>

                    <div className="Refsubcate-info md:col-span-2 md:row-start-2 lg:col-span-1 lg:col-start-2 lg:row-start-1">
                      <ul className="Refsubcate-tags">
                          <li><Link to="#">«Нурлан» мебель Ж-7</Link><span>,&nbsp;</span></li>
                          <li><Link to="#">Купить Мебель в Бишкеке недорого - Торговый Центр Табылга</Link><span>,&nbsp;</span></li>
                          <li><Link to="#">Столы столики и стулья</Link></li>
                      </ul>
                      <h5 className="Refsubcate-name">
                        <Link to="/product-details">Стол со стульями «Наиль»</Link>
                      </h5>
                    </div>

                    <div className="md:col-start-2 md:row-start-1 lg:col-start-3">
                      <div className="Refsubcate-buy">
                        <span className="Refsubcate-badge">Скидка</span>
                        <div className="Refsubcate-price">
                          <del>56,000.00<span>сом</span></del>
                          <ins>46,000.00<span>сом</span> – 54,000.00<span>сом</span></ins>
                        </div>
                        <Link to="/checkout" className="Refsubcate-cart">Купить</Link>
                      </div>
                    </div>
                  </li>
                  <li className="Refsubcate-item grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[28%_44.5%_27.5%]">
                    <div className="Refsubcate-media">
                      <Link to="/product-details" className="Refsubcate-thumb">
                        <img src="https://www.tabilga.kg/wp-content/uploads/2026/12/Диван-Ламар-1-KY.jpg" alt="Диван «Ламар»" loading="lazy" />
                        <img src="https://www.tabilga.kg/wp-content/uploads/2026/12/Диван-Ламар-2-RU.jpg" alt="" aria-hidden="true" loading="lazy" />
                      </Link>
                    </div>

                    <div className="Refsubcate-info md:col-span-2 md:row-start-2 lg:col-span-1 lg:col-start-2 lg:row-start-1">
                      <ul className="Refsubcate-tags">
                          <li><Link to="#">Divandar.kg ММ-03</Link><span>,&nbsp;</span></li>
                          <li><Link to="#">Купить Диван в Бишкеке</Link><span>,&nbsp;</span></li>
                          <li><Link to="#">Купить Мебель в Бишкеке недорого - Торговый Центр Табылга</Link></li>
                      </ul>
                      <h5 className="Refsubcate-name">
                        <Link to="/product-details">Диван «Ламар»</Link>
                      </h5>
                    </div>

                    <div className="md:col-start-2 md:row-start-1 lg:col-start-3">
                      <div className="Refsubcate-buy">
                        <span className="Refsubcate-badge">Скидка</span>
                        <div className="Refsubcate-price">
                          <del>32,000.00<span>сом</span></del>
                          <ins>28,000.00<span>сом</span> – 30,000.00<span>сом</span></ins>
                        </div>
                        <Link to="/checkout" className="Refsubcate-cart">Купить</Link>
                      </div>
                    </div>
                  </li>
                  <li className="Refsubcate-item grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[28%_44.5%_27.5%]">
                    <div className="Refsubcate-media">
                      <Link to="/product-details" className="Refsubcate-thumb">
                        <img src="https://www.tabilga.kg/wp-content/uploads/2026/12/Диван-угловой-Арлан-айвори-акция-1-KY.jpg" alt="Диван угловой «Арлан» (айвори) (акция!)" loading="lazy" />
                        <img src="https://www.tabilga.kg/wp-content/uploads/2026/12/Диван-угловой-Арлан-айвори-акция-2-RU.jpg" alt="" aria-hidden="true" loading="lazy" />
                      </Link>
                    </div>

                    <div className="Refsubcate-info md:col-span-2 md:row-start-2 lg:col-span-1 lg:col-start-2 lg:row-start-1">
                      <ul className="Refsubcate-tags">
                          <li><Link to="#">Divandar.kg ММ-03</Link><span>,&nbsp;</span></li>
                          <li><Link to="#">Купить Диван в Бишкеке</Link><span>,&nbsp;</span></li>
                          <li><Link to="#">Купить Мебель в Бишкеке недорого - Торговый Центр Табылга</Link></li>
                      </ul>
                      <h5 className="Refsubcate-name">
                        <Link to="/product-details">Диван угловой «Арлан» (айвори) (акция!)</Link>
                      </h5>
                    </div>

                    <div className="md:col-start-2 md:row-start-1 lg:col-start-3">
                      <div className="Refsubcate-buy">
                        <span className="Refsubcate-badge">Скидка</span>
                        <div className="Refsubcate-price">
                          <del>90,000.00<span>сом</span></del>
                          <ins>70,000.00<span>сом</span> – 85,000.00<span>сом</span></ins>
                        </div>
                        <Link to="/checkout" className="Refsubcate-cart">Купить</Link>
                      </div>
                    </div>
                  </li>
                  <li className="Refsubcate-item grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[28%_44.5%_27.5%]">
                    <div className="Refsubcate-media">
                      <Link to="/product-details" className="Refsubcate-thumb">
                        <img src="https://www.tabilga.kg/wp-content/uploads/2026/12/Диван-угловой-Морис-2026-с-лежаком-1-KY.jpg" alt="Диван угловой «Морис» (2026) с лежаком" loading="lazy" />
                        <img src="https://www.tabilga.kg/wp-content/uploads/2026/12/Диван-угловой-Морис-2026-с-лежаком-2-RU.jpg" alt="" aria-hidden="true" loading="lazy" />
                      </Link>
                    </div>

                    <div className="Refsubcate-info md:col-span-2 md:row-start-2 lg:col-span-1 lg:col-start-2 lg:row-start-1">
                      <ul className="Refsubcate-tags">
                          <li><Link to="#">Divandar.kg ММ-03</Link><span>,&nbsp;</span></li>
                          <li><Link to="#">Купить Диван в Бишкеке</Link><span>,&nbsp;</span></li>
                          <li><Link to="#">Купить Мебель в Бишкеке недорого - Торговый Центр Табылга</Link></li>
                      </ul>
                      <h5 className="Refsubcate-name">
                        <Link to="/product-details">Диван угловой «Морис» (2026) с лежаком</Link>
                      </h5>
                    </div>

                    <div className="md:col-start-2 md:row-start-1 lg:col-start-3">
                      <div className="Refsubcate-buy">
                        <span className="Refsubcate-badge">Скидка</span>
                        <div className="Refsubcate-price">
                          <del>85,000.00<span>сом</span></del>
                          <ins>75,000.00<span>сом</span> – 83,000.00<span>сом</span></ins>
                        </div>
                        <Link to="/checkout" className="Refsubcate-cart">Купить</Link>
                      </div>
                    </div>
                  </li>
                  <li className="Refsubcate-item grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[28%_44.5%_27.5%]">
                    <div className="Refsubcate-media">
                      <Link to="/product-details" className="Refsubcate-thumb is-wide">
                        <img src="https://www.tabilga.kg/wp-content/uploads/2026/12/lotereya-2027-4x3-kg.jpg" alt="🚗🚗 Лотерея-2027 идёт! 🎁 ВЫИГРАЙТЕ один из двух новых Changan Benben E-Star" loading="lazy" />
                        <img src="https://www.tabilga.kg/wp-content/uploads/2026/12/lotereya-2027-4x3-ru.jpg" alt="" aria-hidden="true" loading="lazy" />
                      </Link>
                    </div>

                    <div className="Refsubcate-info md:col-span-2 md:row-start-2 lg:col-span-1 lg:col-start-2 lg:row-start-1">
                      <ul className="Refsubcate-tags">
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
                      <h5 className="Refsubcate-name">
                        <Link to="/product-details">🚗🚗 Лотерея-2027 идёт! 🎁 ВЫИГРАЙТЕ один из двух новых Changan Benben E-Star</Link>
                      </h5>
                    </div>

                    <div className="md:col-start-2 md:row-start-1 lg:col-start-3">
                      <div className="Refsubcate-buy">
                        <div className="Refsubcate-price">
                          0.00<span>сом</span>
                        </div>
                        <Link to="/product-details" className="Refsubcate-cart">Купить</Link>
                      </div>
                    </div>
                  </li>
                  <li className="Refsubcate-item grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[28%_44.5%_27.5%]">
                    <div className="Refsubcate-media">
                      <Link to="/product-details" className="Refsubcate-thumb">
                        <img src="https://www.tabilga.kg/wp-content/uploads/2026/12/Банкетка-Асель-1-KY.jpg" alt="Банкетка «Асель»" loading="lazy" />
                        <img src="https://www.tabilga.kg/wp-content/uploads/2026/12/Банкетка-Асель-2-RU.jpg" alt="" aria-hidden="true" loading="lazy" />
                      </Link>
                    </div>

                    <div className="Refsubcate-info md:col-span-2 md:row-start-2 lg:col-span-1 lg:col-start-2 lg:row-start-1">
                      <ul className="Refsubcate-tags">
                          <li><Link to="#">«Мухабат» мебель А-8</Link><span>,&nbsp;</span></li>
                          <li><Link to="#">Кресла</Link><span>,&nbsp;</span></li>
                          <li><Link to="#">Купить Мебель в Бишкеке недорого - Торговый Центр Табылга</Link></li>
                      </ul>
                      <h5 className="Refsubcate-name">
                        <Link to="/product-details">Банкетка «Асель»</Link>
                      </h5>
                    </div>

                    <div className="md:col-start-2 md:row-start-1 lg:col-start-3">
                      <div className="Refsubcate-buy">
                        <span className="Refsubcate-badge">Скидка</span>
                        <div className="Refsubcate-price">
                          <del>23,000.00<span>сом</span></del>
                          <ins>19,000.00<span>сом</span> – 21,000.00<span>сом</span></ins>
                        </div>
                        <Link to="/checkout" className="Refsubcate-cart">Купить</Link>
                      </div>
                    </div>
                  </li>
                  <li className="Refsubcate-item grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[28%_44.5%_27.5%]">
                    <div className="Refsubcate-media">
                      <Link to="/product-details" className="Refsubcate-thumb">
                        <img src="https://www.tabilga.kg/wp-content/uploads/2026/12/Диван-угловой-Эрлан-с-лежаком-1-KY.jpg" alt="Диван угловой «Эрлан» с лежаком" loading="lazy" />
                        <img src="https://www.tabilga.kg/wp-content/uploads/2026/12/Диван-угловой-Эрлан-с-лежаком-2-RU.jpg" alt="" aria-hidden="true" loading="lazy" />
                      </Link>
                    </div>

                    <div className="Refsubcate-info md:col-span-2 md:row-start-2 lg:col-span-1 lg:col-start-2 lg:row-start-1">
                      <ul className="Refsubcate-tags">
                          <li><Link to="#">«Мухабат» мебель А-8</Link><span>,&nbsp;</span></li>
                          <li><Link to="#">Купить Диван в Бишкеке</Link><span>,&nbsp;</span></li>
                          <li><Link to="#">Купить Мебель в Бишкеке недорого - Торговый Центр Табылга</Link></li>
                      </ul>
                      <h5 className="Refsubcate-name">
                        <Link to="/product-details">Диван угловой «Эрлан» с лежаком</Link>
                      </h5>
                    </div>

                    <div className="md:col-start-2 md:row-start-1 lg:col-start-3">
                      <div className="Refsubcate-buy">
                        <span className="Refsubcate-badge">Скидка</span>
                        <div className="Refsubcate-price">
                          <del>75,000.00<span>сом</span></del>
                          <ins>65,000.00<span>сом</span> – 73,000.00<span>сом</span></ins>
                        </div>
                        <Link to="/checkout" className="Refsubcate-cart">Купить</Link>
                      </div>
                    </div>
                  </li>
                  <li className="Refsubcate-item grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[28%_44.5%_27.5%]">
                    <div className="Refsubcate-media">
                      <Link to="/product-details" className="Refsubcate-thumb">
                        <img src="https://www.tabilga.kg/wp-content/uploads/2026/12/Диван-Бристоль-1-KY.jpg" alt="Диван «Бристоль»" loading="lazy" />
                        <img src="https://www.tabilga.kg/wp-content/uploads/2026/12/Диван-Бристоль-2-RU.jpg" alt="" aria-hidden="true" loading="lazy" />
                      </Link>
                    </div>

                    <div className="Refsubcate-info md:col-span-2 md:row-start-2 lg:col-span-1 lg:col-start-2 lg:row-start-1">
                      <ul className="Refsubcate-tags">
                          <li><Link to="#">«Мухабат» мебель А-8</Link><span>,&nbsp;</span></li>
                          <li><Link to="#">Купить Диван в Бишкеке</Link><span>,&nbsp;</span></li>
                          <li><Link to="#">Купить Мебель в Бишкеке недорого - Торговый Центр Табылга</Link></li>
                      </ul>
                      <h5 className="Refsubcate-name">
                        <Link to="/product-details">Диван «Бристоль»</Link>
                      </h5>
                    </div>

                    <div className="md:col-start-2 md:row-start-1 lg:col-start-3">
                      <div className="Refsubcate-buy">
                        <span className="Refsubcate-badge">Скидка</span>
                        <div className="Refsubcate-price">
                          <del>39,000.00<span>сом</span></del>
                          <ins>35,000.00<span>сом</span> – 37,000.00<span>сом</span></ins>
                        </div>
                        <Link to="/checkout" className="Refsubcate-cart">Купить</Link>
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
                  
          
                  
                  <button type="submit" className="Refrigerators-filter-button">Фильтр</button>
                </form>
              </aside>
            </div>
          </div>
        </div>
      </section>
      <section className="ShoppingCenter ShoppingCenter-box">
        <div className="container">
          <div className=" grid grid-cols-1 gap-5">
            <h2 className="ShoppingCenter-title">Торговый Центр и Интернет-магазин мебели «Табылга» Бишкек</h2>
            <h3 className="ShoppingCenter-subtitle">
              Торговый Центр Мебели Табылга — Ваш лучший Помощник в выборе мебели.
            </h3>

            <div className="ShoppingCenter-video">
              <iframe
                src="https://www.youtube.com/embed/YIfrNpVBTUc?si=IZCV39WUS0cjgUc2"
                title="YouTube video player"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              ></iframe>
            </div>

            <p className="ShoppingCenter-text">
              Имея огромный опыт продаж на рынке мебели Мы точно знаем, что предложить нашим дорогим покупателям в выборе кухонных и спальных гарнитуров, комодов и мягкой мебели, диванов и кресел, столов и стульев, стенок и прихожих. Если Вы обустраиваете новую квартиру, либо дом очень важно начать подбор необходимой для Вас мебели до начала ремонта, чтобы правильно расположить все коммуникации в соответствии с размерами и мебельной конфигурацией.
            </p>

            <div>
              <button type="button" className="ShoppingCenter-more" onClick={() => setShowMore(!showMore)} aria-expanded={showMore}>
                {showMore ? "▾ Скрыть" : "▸ Читать далее"}
              </button>
            </div>

            {showMore && (
              <div className="grid grid-cols-1 gap-5">
                <p className="ShoppingCenter-text">
                  В Нашем Торговом Комплексе “Табылга” Вам помогут подобрать нужный для Вас комплект мебели по Вашему вкусу и бюджету, а также есть варианты мебели в кредит и рассрочку на выгодных условиях. У нас в Комплексе продаются гарнитуры Турецких, Российских, Белорусских, Итальянских и Кыргызских производителей, поэтому здесь Вы можете наглядно сравнить весь ассортимент мебели в Бишкеке. В отличие от других магазинов мы предлагаем практически всю линейку мебельных производителей в одном месте. Вам не придется тратить Ваше драгоценное время на посещение маленьких магазинов мебели с неудобной парковкой и маленьким выбором ограниченного производителя, если Вы решите сделать покупку в “Табылге”. На втором и третьем этажах Торгового Комплекса удобно расположены современная, красивая, удобная и комфортабельная мягкая мебель, диваны и кресла. Все молодожены могут найти для себя самые изящные спальные гарнитуры, кухонные гарнитуры, комоды и матрацы по своему вкусу и кошельку. Для Вашего удобства создан сайт www.tabilga.kg, где в любое свободное для Вас время вы можете не спеша ознакомиться с нашим каталогом мебели, а наш кол-центр с радостью ответит на любые Ваши вопросы и даже поможет оформить покупку и доставку не только по городу Бишкек, но в регионы.
                </p>
                <p className="ShoppingCenter-text">
                  Нас по праву называют Мебельным Центром ведь мы постарались собрать в одном месте лучшие кухни, самую мягкую мебель и наикомфортнейшие диваны для Наших покупателей. Особенно Важно, что мы предоставляем очень широкий диапазон цен на всю мебель от 5000 сом до 400000 сом и это тоже делает Торговый Комплекс “Табылга” — Центром Мебели в нашем городе. При этом мы всегда следим за модой в мебельной индустрии поэтому у Нас есть редкие дизайнерские спальные гарнитуры из Италии и Турции. Также надо отметить, что наши местные мастера также могут специально для Вас подготовить дизайн и спроектировать любую мебель по Вашим требованиям. Для приема гостей на высшем уровне мы предложим Вам Столы и Стулья из натурального дерева различных пород, в различных комплектах на разное количество персон. Также имеется эксклюзивная мебель местных мастеров из Ореха, такую мебель в Бишкеке можно приобрести только в “Табылге”. А для того, чтобы отреставрировать или произвести ремонт уже имеющейся у Вас мебели, либо заняться производством мебели лично — на первом этаже торгового комплекса есть все необходимые строительные инструменты и материалы. В будущем мы планируем открыть самый большой Мебельный Центр в Кыргызстане, чтобы Вам было еще интереснее посещать нас и совершать покупки. Таким образом “Табылга” и дальше будет улучшать ассортимент всей мебели для того, чтобы удобство Наших клиентов всегда было на первом месте.
                </p>
                <div className="ShoppingCenter-video">
                  <iframe
                    src="https://www.youtube.com/embed/T6O4Zu24hBw?si=msgZKzGMxDYZu9Ct"
                    title="YouTube video player"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  ></iframe>
                </div>
                <p className="ShoppingCenter-text">
                  У нас есть мебель в рассрочку и кредит по низким процентам, дешёво и недорого для всех наших покупателей в Бишкеке. И так же большой выбор на заказ. Можем отправить в Ош, Джалал-Абад, Иссык-Куль, Талас и Нарын.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

export default Mebel;
