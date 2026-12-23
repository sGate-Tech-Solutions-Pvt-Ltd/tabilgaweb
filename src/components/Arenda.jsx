import { Link } from "react-router";

function Arenda() {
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
                <Link to="/arenda" title="Аренда" aria-current="page">Аренда</Link>
                <span className="ProductDetail-pagecrumbs-separator">»</span>
              </li>
            </ol>
          </nav>
        </div>
      </section>

      <section className="arenda">
        <div className="container">
          <div className="arenda-content grid grid-cols-1 gap-5">
            <figure className="arenda-figure">
              <img
                className="arenda-image"
                loading="lazy"
                src="https://www.tabilga.kg/wp-content/uploads/2021/01/начать-свой-бизнес-300x224.jpg"
                alt="начать свой бизнес"
                width="300"
                height="224"
              />
              <figcaption className="arenda-caption">
                <strong>Начинай Бизнес и Мечту в ТЦ Табылге</strong>
              </figcaption>
            </figure>

            <p className="arenda-quote">
              <em>«Начните свой бизнес сегодня в самом успешном и большом Торговом Центре Табылга…»</em>
            </p>

            <p className="arenda-text">
              Бизнес в Кыргыстане и конкретно в Бишкеке в сферах торговли и услуг начинается с правильно
              подобранной локации Вашего места. Торговый Комплекс «Табылга» предлагает Вам самое доступное и
              проходимое место для торговли в сфере бытовой и строительной техники, мебели и финансовых услуг. На
              сегодняшний день Нас посещают от 10000 до 18000 покупателей ежедневно. Имеется на территории
              автопарковка на 500 машин, ресторан быстрого питания «На Востоке», итальянская кофейня Cellini,
              автомойка, «Мир ключей», Намазкана. Для Вашего удобства у нас имеется на:
            </p>

            <ul className="arenda-list grid grid-cols-1 gap-1">
              <li>
                <strong>1 и 2 этаж — Бытовая Техника</strong> — Общая площадь под бытовую технику — 3000 квадратных
                метров.
              </li>
              <li>
                <strong>2 и 3 этаж — Мебель</strong> — Общая площадь под мебель — 4500 квадратных метров
              </li>
              <li>
                <strong>1й этаж</strong> — строй товары и материалы
              </li>
            </ul>

            <p className="arenda-alert">
              <strong>Хотите узнать больше о правилах аренды??? ЗВОНИТЕ</strong>
            </p>

            <p className="arenda-text">
              <strong>
                <em>
                  Телефон менеджера по аренде — <a href="tel:0551334471">0551-334-471</a> Сапаралиев Канат
                  Алтынбекович
                </em>
              </strong>
            </p>

            <p className="arenda-text">Наши сайты:</p>

            <p className="arenda-text">
              <a href="https://www.tabilga.kg" target="_blank" rel="noopener noreferrer">
                https://www.tabilga.kg
              </a>
            </p>

            <p className="arenda-text">
              Адрес: г.Бишкек, Торговый Комплекс «Табылга» проспект Жибек-Жолу №150 (пересекает ул. Буденого), район
              Аламединского рынка
            </p>

            <p className="arenda-text">
              FB:{" "}
              <a href="https://m.facebook.com/tabilga150/" target="_blank" rel="noopener noreferrer">
                https://m.facebook.com/tabilga150/
              </a>
            </p>

            <p className="arenda-text">
              Как арендовать торговое место в ТК «Табылга»-
              <strong>
                <em>0551-334-471 Сапаралиев Канат Алтынбекович</em>
              </strong>
              (менеджер)-Начните свой бизнес сегодн
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export default Arenda;
