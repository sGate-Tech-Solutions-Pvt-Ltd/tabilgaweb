import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import ProductGallery from "./ProductGallery.jsx";
import DiscountProducts from "./DiscountProducts.jsx";

function ProductDetailStickyBar({ className = "", hidden = false, barRef }) {
  return (
    <div ref={barRef} className={`ProductDetailsticky ${className}`.trim()} aria-hidden={hidden || undefined}>
      <div className="ProductDetail-sticky-col ProductDetail-sticky-name">
        <span>Стол-трансформер &quot;Арна&quot; (коричневый)</span>
      </div>
      <div className="ProductDetail-sticky-col">
        <del className="ProductDetail-sticky-price">сом21,000.00</del>
      </div>
      <div className="ProductDetail-sticky-col staricons">
        <span className="ProductDetail-sticky-stars" aria-label="Рейтинг 0 из 5">
          <i className="fas fa-star" aria-hidden="true"></i>
          <i className="fas fa-star" aria-hidden="true"></i>
          <i className="fas fa-star" aria-hidden="true"></i>
          <i className="fas fa-star" aria-hidden="true"></i>
          <i className="fas fa-star" aria-hidden="true"></i>
        </span>
      </div>
      <div className="ProductDetail-sticky-col">
        <Link to="/checkout" className="ProductDetail-sticky-button" tabIndex={hidden ? -1 : undefined}>
          <i className="fas fa-shopping-cart" aria-hidden="true"></i>
          КУПИТЬ
        </Link>
      </div>
    </div>
  );
}

function ProductDetails() {
  const [captcha, setCaptcha] = useState("");
  const inlineBarRef = useRef(null);
  const [showStickyBar, setShowStickyBar] = useState(false);

  // Show the fixed bottom bar once the inline buy bar has scrolled out of view at the top.
  useEffect(() => {
    const handleScroll = () => {
      const inlineBar = inlineBarRef.current;
      if (!inlineBar) return;
      setShowStickyBar(inlineBar.getBoundingClientRect().bottom <= 0);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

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
          <Link to="#" title="Газовая и электроплита Simfer 2-2" aria-current="page">
            Газовая и электроплита Simfer 2-2
          </Link>
          <span className="ProductDetail-pagecrumbs-separator">»</span>
        </li>
      </ol>
    </nav>
</div></section>


    <section className="ProductDetail">
      <div className="container">
        <div className="ProductDetail-card">
          <div className="grid grid-cols-1 lg:grid-cols-[46%_54%]">
            <div>
              <ProductGallery />
            </div>

            <div>
              <div className="ProductDetail-info">
                <nav className="ProductDetail-breadcrumbs" aria-label="Breadcrumb">
                  <Link to="/">Табылга</Link>
                  <i className="fas fa-angle-right" aria-hidden="true"></i>
                  <Link to="#">Shop</Link>
                  <i className="fas fa-angle-right" aria-hidden="true"></i>
                  <Link to="#">Пылесосы</Link>
                  <i className="fas fa-angle-right" aria-hidden="true"></i>
                  <Link to="#">для сухой уборки</Link>
                  <i className="fas fa-angle-right" aria-hidden="true"></i>
                  <span>🚗🚗 Лотерея-2027 идёт! 🎁 ВЫИГРАЙТЕ один из двух новых Changan Benben E-Star</span>
                </nav>

                <h1 className="ProductDetail-title">🚗🚗 Лотерея-2027 идёт! 🎁 ВЫИГРАЙТЕ один из двух новых Changan Benben E-Star</h1>
                <p className="ProductDetail-price">0.00сом</p>


                <ProductDetailStickyBar barRef={inlineBarRef} />



                <form
                  className="ProductDetail-form"
                  onSubmit={(event) => event.preventDefault()}
                >
                  <label className="ProductDetail-label" htmlFor="ProductDetail-phone">
                    Phone
                  </label>
                  <input
                    id="ProductDetail-phone"
                    className="ProductDetail-input"
                    type="tel"
                    name="phone"
                    placeholder="0505888880"
                    required
                  />

                  <fieldset className="ProductDetail-captcha">
                    <legend>
                      Пожалуйста, подтвердите, что вы человек, выбрав <span>флаг</span>.
                    </legend>
                    <label className={captcha === "heart" ? "is-checked" : ""}>
                      <input
                        type="radio"
                        name="captcha"
                        value="heart"
                        aria-label="Сердце"
                        onChange={() => setCaptcha("heart")}
                      />
                      <svg width="50" height="50" viewBox="0 0 576 512" aria-hidden="true">
                        <path fill="currentColor" d="M415 24c-53 0-103 42-127 65-24-23-74-65-127-65C70 24 16 77 16 166c0 72 67 133 69 135l187 181c9 8 23 8 32 0l187-180c2-3 69-64 69-136 0-89-54-142-145-142z" />
                      </svg>
                    </label>
                    <label className={captcha === "flag" ? "is-checked" : ""}>
                      <input
                        type="radio"
                        name="captcha"
                        value="flag"
                        aria-label="Флаг"
                        onChange={() => setCaptcha("flag")}
                      />
                      <svg width="50" height="50" viewBox="0 0 512 512" aria-hidden="true">
                        <path fill="currentColor" d="M350 99c-54 0-98-35-166-35-25 0-47 4-68 12a56 56 0 004-24C118 24 95 1 66 0a56 56 0 00-34 102v386c0 13 11 24 24 24h16c13 0 24-11 24-24v-94c28-12 64-23 114-23 54 0 98 35 166 35 48 0 86-16 122-41 9-6 14-15 14-26V96c0-23-24-39-45-29-35 16-77 32-117 32z" />
                      </svg>
                    </label>
                    <label className={captcha === "key" ? "is-checked" : ""}>
                      <input
                        type="radio"
                        name="captcha"
                        value="key"
                        aria-label="Ключ"
                        onChange={() => setCaptcha("key")}
                      />
                      <svg width="50" height="50" viewBox="0 0 512 512" aria-hidden="true">
                        <path fill="currentColor" d="M512 176a176 176 0 01-209 173l-24 27a24 24 0 01-18 8h-37v40c0 13-11 24-24 24h-40v40c0 13-11 24-24 24H24c-13 0-24-11-24-24v-78c0-6 3-13 7-17l162-162a176 176 0 11343-55zm-176-48a48 48 0 1096 0 48 48 0 00-96 0z" />
                      </svg>
                    </label>
                  </fieldset>

                  <button type="submit" className="ProductDetail-button">
                    Перезвоните мне
                  </button>
                </form>

 






                <div className="ProductDetail-meta">
                  Категории:{" "}
                    <Link to="#">Artel</Link>,{" "}
                    <Link to="#">AUX</Link>,{" "}
                    <Link to="#">BEKO</Link>,{" "}
                    <Link to="#">Blesk</Link>,{" "}
                    <Link to="#">Ferre</Link>,{" "}
                    <Link to="#">Gree</Link>,{" "}
                    <Link to="#">Hanza</Link>,{" "}
                    <Link to="#">Hisense</Link>,{" "}
                    <Link to="#">Indesit</Link>,{" "}
                    <Link to="#">Itimat</Link>,{" "}
                    <Link to="#">LG</Link>,{" "}
                    <Link to="#">Midea</Link>,{" "}
                    <Link to="#">Samsung</Link>,{" "}
                    <Link to="#">Simfer</Link>,{" "}
                    <Link to="#">Snowcap</Link>,{" "}
                    <Link to="#">TCL</Link>,{" "}
                    <Link to="#">Yasin</Link>,{" "}
                    <Link to="#">Авангард</Link>,{" "}
                    <Link to="#">Атлант</Link>,{" "}
                    <Link to="#">Бирюса</Link>,{" "}
                    <Link to="#">Витринные холодильники</Link>,{" "}
                    <Link to="#">Водонагреватели</Link>,{" "}
                    <Link to="#">Встраиваемые духовки</Link>,{" "}
                    <Link to="#">Встраиваемые поверхности</Link>,{" "}
                    <Link to="#">Вытяжки</Link>,{" "}
                    <Link to="#">Газовые плиты</Link>,{" "}
                    <Link to="#">Газовые поверхности</Link>,{" "}
                    <Link to="#">Диспенсеры и помпы для воды</Link>,{" "}
                    <Link to="#">для сухой уборки</Link>,{" "}
                    <Link to="#">Индукционные плиты</Link>,{" "}
                    <Link to="#">Комбинированные плиты</Link>,{" "}
                    <Link to="#">Комбинированные поверхности</Link>,{" "}
                    <Link to="#">Кондиционеры</Link>,{" "}
                    <Link to="#">Кресла</Link>,{" "}
                    <Link to="#">Кровати</Link>,{" "}
                    <Link to="#">Кровати двухъярусные</Link>,{" "}
                    <Link to="#">Купить Диван в Бишкеке</Link>,{" "}
                    <Link to="#">Купить Мебель в Бишкеке недорого - Торговый Центр Табылга</Link>,{" "}
                    <Link to="#">Купить Холодильник в Бишкеке</Link>,{" "}
                    <Link to="#">Кухонные гарнитуры</Link>,{" "}
                    <Link to="#">Кухонные уголки</Link>,{" "}
                    <Link to="#">Микроволновые печи</Link>,{" "}
                    <Link to="#">Мини духовки</Link>,{" "}
                    <Link to="#">Морозильные камеры</Link>,{" "}
                    <Link to="#">Мультиварки</Link>,{" "}
                    <Link to="#">Обогреватели</Link>,{" "}
                    <Link to="#">Однокамерные холодильники</Link>,{" "}
                    <Link to="#">Плиты</Link>,{" "}
                    <Link to="#">Полноразмерные посудомоечные машины</Link>,{" "}
                    <Link to="#">Посудомоечные машины</Link>,{" "}
                    <Link to="#">Пылесосы</Link>,{" "}
                    <Link to="#">Спальные гарнитуры</Link>,{" "}
                    <Link to="#">Стенки мебельные</Link>,{" "}
                    <Link to="#">Стиральные Машины</Link>,{" "}
                    <Link to="#">Столы столики и стулья</Link>,{" "}
                    <Link to="#">Телевизоры</Link>,{" "}
                    <Link to="#">Техника для кухни</Link>,{" "}
                    <Link to="#">Техника для приготовления блюд</Link>,{" "}
                    <Link to="#">Техника для приготовления напитков</Link>,{" "}
                    <Link to="#">Узкие посудомоечные машины</Link>,{" "}
                    <Link to="#">Холодильники Side By Side</Link>,{" "}
                    <Link to="#">Холодильники и морозильные камеры</Link>,{" "}
                    <Link to="#">Шкафы</Link>,{" "}
                    <Link to="#">Электрические духовки</Link>,{" "}
                    <Link to="#">Электрические плиты</Link>,{" "}
                    <Link to="#">Электрические поверхности</Link>,{" "}
                    <Link to="#">Электрочайники</Link>
                </div>
              </div>
            </div>
          </div>

          <div className="ProductDetail-tabs">
            <ul>
              <li>
                <span className="is-active">Описание</span>
              </li>
            </ul>
          </div>

          <div className="ProductDetail-description">
              <p>🚗<strong>Лотерея-2027 идёт! ВЫИГРАЙТЕ один из двух новых Changan Benben E-Star📞Звоните по всем вопросам: 0505888880, 0556334433, 0505334433</strong></p>

              <p>🏢 1й+2й этаж | Центр Бытовой техники и Мебели — Торговый Комплекс «Табылга», г. Бишкек, проспект Жибек-Жолу 500 (пересекает ул. Будённого), район Аламединского рынка</p>

              <p><strong>🎟️✨ КАТЫШУУ ОҢОЙ — ЭКИ АВТОУНАА ЖАНА 20 БАЙГЕ СИЗДИ КҮТҮП ЖАТАТ! 🎁</strong></p>

              <p>Эки жаңы Changan Benben E-Star автоунаасынын бирин же үйүңүз үчүн техниканы утуп алгыңыз келеби? 🚗🚗 Анда «Табылга» СБнун жаңы лотереясына катышыңыз! Лотерея 25-ноябрдан 28-мартка чейин уланат, байге ойнотуу — 29-мартта.</p>

              <p><strong>🏆 Байгелер:</strong> эки автоунаа жана үй үчүн 20 байге — 5 кир жуучу машина, 5 муздаткыч, 5 телевизор жана 5 микротолкундуу меш (бардыгы 22 байге).</p>

              <p><strong>🎟️ Болгону төрт кадам:</strong><br />

              🛍️ 1. «Табылга» СБнан 250 сомдон кем эмес сумма менен соода кылыңыз.<br />

              📱 2. Tabylga тиркемесинен катталыңыз.<br />

              📢 3. Тиркемеге товар же кызмат боюнча жаңы жарнама жайгаштырыңыз.<br />

              ❤️ 4. Instagram баракчаларыбызга жазылыңыз: @tabylga_avto, @tabylga.app, @tabylga_bytovaya, @tabylga_mebel.</p>

              <p>Билетти берүү пунктунан алыңыз — мындай пункттар соода комплексинин ар бир кабатында бар. 🍀</p>

              <p><strong>🎁 Канча билет берилет:</strong><br />

              • 250 сомдон 4 999 сомго чейин — 1 билет<br />

              • 5 000 сомдон 9 999 сомго чейин — 2 билет<br />

              • 10 000 сомдон 14 999 сомго чейин — 3 билет<br />

              • 15 000 сомдон жогору — 4 билет<br />

              Бир сатып алуучуга 100 билеттен ашык берилбейт.</p>

              <p>⏰ Байге ойнотуу ЭЛЕ КЕЛИП КАТЫШКАНДАРДЫН АРАСЫНДА гана өткөрүлөт: катышпаган жеңүүчүнүн байгеси кайрадан ойнотулат. 👥 Катышууга он сегиз жаштан ашкан Кыргыз Республикасынын жарандары укуктуу. Толук эрежелер «Табылга» СБнун биринчи кабатында, Ж-19 бутигинде.</p>

              <p><strong>📅 Билеттер 2027-жылдын 28-мартына чейин (кошо) берилет.</strong><br />

              <strong>🏆 Байге ойнотуу — 2027-жылдын 29-мартында саат 19:00до «Табылга» СБнун негизги кире беришинде.</strong></p>

              <p>📍 «Табылга» СБнун дареги: Бишкек шаары, Жибек-Жолу проспектиси, 500, Аламүдүн базарынын району.</p>

              <hr />

              <p><strong>🎟️✨ УЧАСТВОВАТЬ ЛЕГКО — ДВА АВТОМОБИЛЯ И 20 ПРИЗОВ ЖДУТ ВАС! 🎁</strong></p>

              <p>Хотите шанс выиграть один из двух новых Changan Benben E-Star или технику для дома? 🚗🚗 Тогда участвуйте в новой лотерее ТК «Табылга»! Лотерея идёт с 25 ноября по 28 марта, розыгрыш — 29 марта.</p>

              <p><strong>🏆 Призы:</strong> два автомобиля и 20 призов для дома — 5 стиральных машин, 5 холодильников, 5 телевизоров и 5 микроволновых печей (всего 22 приза).</p>

              <p><strong>🎟️ Всего четыре шага:</strong><br />

              🛍️ 1. Совершите покупку на сумму от 250 сомов в ТК «Табылга».<br />

              📱 2. Зарегистрируйтесь в приложении Tabylga.<br />

              📢 3. Разместите новую публикацию товара или услуги в приложении Tabylga.<br />

              ❤️ 4. Подпишитесь на Instagram-страницы: @tabylga_avto, @tabylga.app, @tabylga_bytovaya, @tabylga_mebel.</p>

              <p>Получите билет на пункте выдачи — такие пункты есть на каждом этаже торгового комплекса. 🍀</p>

              <p><strong>🎁 Сколько билетов выдают:</strong><br />

              • от 250 до 4 999 сомов — 1 билет<br />

              • от 5 000 до 9 999 сомов — 2 билета<br />

              • от 10 000 до 14 999 сомов — 3 билета<br />

              • более 15 000 сомов — 4 билета<br />

              Не более 100 билетов на одного покупателя.</p>

              <p>⏰ Розыгрыш проходит ТОЛЬКО СРЕДИ ПРИСУТСТВУЮЩИХ: приз отсутствующего победителя разыгрывается заново. 👥 Участвовать могут граждане Кыргызской Республики старше 18 лет. Полные правила — на первом этаже ТК «Табылга», в бутике Ж-19.</p>

              <p><strong>📅 Билеты выдаются до 28 марта 2027 года включительно.</strong><br />

              <strong>🏆 Розыгрыш — 29 марта 2027 года в 19:00 у главного входа в ТК «Табылга».</strong></p>

              <p>📍 Адрес ТК «Табылга»: г. Бишкек, проспект Жибек-Жолу, 500, район Аламединского рынка.</p>

              <p>💥 <Link to="#">Лотерея-2027 идёт! ВЫИГРАЙТЕ один из двух новых Changan Benben E-Star в Instagram</Link></p>

              <p>📌 Для Вашего удобства в торговом комплексе есть: наземная и подземная 🅿парковка (бесплатно 15 мин.), 🚗автомойка в подземной парковке, просторная новая 🕌намазкана для 🧔мужчин и 🧕женщин (1 этаж), ☕кофе с собой Cellini (1 этаж), ♨️ кафе «На Востоке», где можно вкусно поесть. 🏦Банк KICB, Банк Азии, Аманаткредит.📌</p>
          </div>

          <p className="ProductDetail-notice">
            Табылга соода борборуна келээрден мурда бизде болгон таварлардын бар жогун байланышып алып келиниздер.
            <br />
            <br />
            Перед покупкой пожалуйста уточняйте цену и наличие товара на месте.
          </p>

          <h4 className="ProductDetail-subtitle">Где находится Табылга?</h4>

          <div className="ProductDetail-contacts">
            <strong>Позвоните нам, 24/7:</strong>{" "}
            <Link to="tel:0505888880">0 505 88-88-80</Link>,{" "}
            <Link to="tel:0505334433">0 505 33-44-33</Link>,{" "}
            <Link to="tel:0555334433">0 555 33-44-33</Link>
            <br />
            <strong>Напишите нам в:</strong>{" "}
            <i className="fab fa-whatsapp ProductDetail-whatsapp" aria-hidden="true"></i>{" "}
            <Link to="#">WhatsApp</Link>{" "}
            <i className="fab fa-facebook-square ProductDetail-facebook" aria-hidden="true"></i>{" "}
            <Link to="#">Facebook</Link>
            <br />
            <strong>Посмотрите нас в:</strong>{" "}
            <i className="fab fa-instagram ProductDetail-instagram" aria-hidden="true"></i>{" "}
            <Link to="#">Instagram</Link>{" "}
            <i className="fab fa-youtube ProductDetail-youtube" aria-hidden="true"></i>{" "}
            <Link to="#">YouTube</Link>
          </div>

          <div className="ProductDetail-address">
            <strong>Дарек:</strong> Бишкек ш., «Табылга» соода борбору, Жибек-Жолу/Буденого, 150. Аламүдүн базарынын аянты.{" "}
            <Link to="https://www.google.com/maps/place/The+Tabylga+Shopping+Center/@42.8879438,74.6369501,17z/data=!4m5!3m4!1s0x0:0x762ef4d51c1574df!8m2!3d42.8877778!4d74.6386111?hl=kg">
              Кантип барса болот =&gt;
            </Link>
            <br />
            <strong>Адрес:</strong> г. Бишкек, торговый комплекс «Таблыга», Жибек-Жолу/Буденого, 150. Район Аламединского базара.{" "}
            <Link to="https://www.google.com/maps/place/The+Tabylga+Shopping+Center/@42.8879438,74.6369501,17z/data=!4m5!3m4!1s0x0:0x762ef4d51c1574df!8m2!3d42.8877778!4d74.6386111?hl=ru">
              Как проехать =&gt;
            </Link>
          </div>
        </div>
      </div>
    </section>

    <DiscountProducts />

    <ProductDetailStickyBar
      className={`is-fixed${showStickyBar ? " is-visible" : ""}`}
      hidden={!showStickyBar}
    />

   
    </>
  );
}

export default ProductDetails;
