import { Link } from "react-router";

function SearchPage() {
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
                <Link to="/SearchPage" aria-current="page">Результаты поиска для: Холодильники</Link>
              </li>
            </ol>
          </nav>
        </div>
      </section>

      <section className="searcgPage">
        <div className="container">
          <header className="searcgPage-header">
            <h1 className="Pagetitle">
              Результаты поиска для: <span>Холодильники</span>
            </h1>
          </header>

          <div className="searcgPage-list grid grid-cols-1 gap-5">
            <article className="searcgPage-item grid grid-cols-1 md:grid-cols-[33.333%_66.666%] gap-y-5">
              <div className="searcgPage-media">
                <Link to="/LotereyaDetails" aria-hidden="true" tabIndex={-1}>
                  <img className="searcgPage-image" src="https://www.tabilga.kg/wp-content/uploads/2026/10/ly-invite-2.png" alt="" width="400" height="711" loading="lazy" />
                </Link>
              </div>

              <div className="searcgPage-body">
                <header>
                  <div className="searcgPage-meta">
                    <Link to="#">Store Manager2</Link>
                    <span className="searcgPage-meta-sep">|</span>
                    <time dateTime="2026-09-26T12:00:00+00:00">26/09/2026</time>
                  </div>
                  <h4 className="searcgPage-item-title">
                    <Link to="/LotereyaDetails">🔥 ОШОЛ КҮН КЕЛДИ! БҮГҮН, 28-СЕНТЯБРДА, СААТ 19:00дө СИЗДЕРДИ КҮТӨБҮЗ!</Link>
                  </h4>
                </header>

                <p className="searcgPage-excerpt">Кыялданууну токтотуңуз — бүгүн кимдир бирөө үйүнө жаңы, мыкты Changan X5 Plus кроссоверин минип кетет! Хватит мечтать — сегодня кто-то уедет домой на новеньком дерзком...</p>

                <footer>
                  <Link to="/LotereyaDetails" className="searcgPage-more">Ещё</Link>
                </footer>
              </div>
            </article>

            <article className="searcgPage-item grid grid-cols-1 md:grid-cols-[33.333%_66.666%] gap-y-5">
              <div className="searcgPage-media">
                <Link to="/LotereyaDetails" aria-hidden="true" tabIndex={-1}>
                  <img className="searcgPage-image" src="https://www.tabilga.kg/wp-content/uploads/2025/11/Лотерея-15-11-RU.jpg" alt="Лотерея-15-11 RU" width="400" height="400" loading="lazy" />
                </Link>
              </div>

              <div className="searcgPage-body">
                <header>
                  <div className="searcgPage-meta">
                    <Link to="#">Store Manager2</Link>
                    <span className="searcgPage-meta-sep">|</span>
                    <time dateTime="2025-11-15T08:44:04+00:00">15/11/2025</time>
                  </div>
                  <h4 className="searcgPage-item-title">
                    <Link to="/LotereyaDetails">🚗 БИЗДИН ЛОТЕРЕЯГА КАТЫШЫП, Changan X5 Plus УНААСЫН УТУП АЛЫҢЫЗ! 🎉 ❗ Бул жерди басыңыз ❗</Link>
                  </h4>
                </header>

                <p className="searcgPage-excerpt">📢 Урматтуу кыргызстандыктар! «Табылга» Соода Комплекси КЫШТЫН БАШКЫ ЛОТЕРЕЯСЫН баштайт! Жаңы унаага ээ болуу мүмкүнчүлүгүңүз бүгүнөн тарта башталат! 🔥...</p>

                <footer>
                  <Link to="/LotereyaDetails" className="searcgPage-more">Ещё</Link>
                </footer>
              </div>
            </article>

            <article className="searcgPage-item grid grid-cols-1 md:grid-cols-[33.333%_66.666%] gap-y-5">
              <div className="searcgPage-media">
              </div>

              <div className="searcgPage-body">
                <header>
                  <h4 className="searcgPage-item-title">
                    <Link to="/">Табылга Copy</Link>
                  </h4>
                </header>

                <p className="searcgPage-excerpt">Холодильники Мебель Стиральные Машины Газовые Плиты Телевизоры Пылесосы Микроволновые печи Мини духовки Мультиварки Водонагреватели Обогреватели Холодильники...</p>

                <footer>
                  <Link to="/" className="searcgPage-more">Ещё</Link>
                </footer>
              </div>
            </article>

            <article className="searcgPage-item grid grid-cols-1 md:grid-cols-[33.333%_66.666%] gap-y-5">
              <div className="searcgPage-media">
                <Link to="/product-details" aria-hidden="true" tabIndex={-1}>
                  <img className="searcgPage-image" src="https://www.tabilga.kg/wp-content/uploads/2023/04/Автомобильный-холодильник-Starwind-24-литра-1.jpg" alt="Автомобильный холодильник Starwind 24 литра" width="400" height="400" loading="lazy" />
                </Link>
              </div>

              <div className="searcgPage-body">
                <header>
                  <h4 className="searcgPage-item-title">
                    <Link to="/product-details">Автомобильный холодильник Starwind 24 литра</Link>
                  </h4>
                </header>

                <p className="searcgPage-excerpt">🛑 Уважаемые клиенты! Данный товар более не поставляется, но мы предлагаем вам посмотреть другие однокамерные холодильники в торговом комплексе...</p>

                <footer>
                  <Link to="/product-details" className="searcgPage-more">Ещё</Link>
                </footer>
              </div>
            </article>

            <article className="searcgPage-item grid grid-cols-1 md:grid-cols-[33.333%_66.666%] gap-y-5">
              <div className="searcgPage-media">
                <Link to="/product-details" aria-hidden="true" tabIndex={-1}>
                  <img className="searcgPage-image" src="https://www.tabilga.kg/wp-content/uploads/2022/08/Холодильник-двухкамерный-KEG-на-135-литров-1.jpg" alt="Холодильник двухкамерный KEG на 135 литров" width="400" height="400" loading="lazy" />
                </Link>
              </div>

              <div className="searcgPage-body">
                <header>
                  <h4 className="searcgPage-item-title">
                    <Link to="/product-details">Холодильник двухкамерный KEG на 135 литров</Link>
                  </h4>
                </header>

                <p className="searcgPage-excerpt">🛑 Уважаемые клиенты! Данного холодильника нет в продаже, но мы предлагаем вам другие двухкамерные холодильники в торговом комплексе «Табылга»!...</p>

                <footer>
                  <Link to="/product-details" className="searcgPage-more">Ещё</Link>
                </footer>
              </div>
            </article>

            <article className="searcgPage-item grid grid-cols-1 md:grid-cols-[33.333%_66.666%] gap-y-5">
              <div className="searcgPage-media">
                <Link to="/product-details" aria-hidden="true" tabIndex={-1}>
                  <img className="searcgPage-image" src="https://www.tabilga.kg/wp-content/uploads/2022/08/Витринный-холодильник-KLEO-на-478-литров-1.jpg" alt="Витринный холодильник KLEO на 478 литров" width="400" height="400" loading="lazy" />
                </Link>
              </div>

              <div className="searcgPage-body">
                <header>
                  <h4 className="searcgPage-item-title">
                    <Link to="/product-details">Витринный холодильник KLEO на 478 литров</Link>
                  </h4>
                </header>

                <p className="searcgPage-excerpt">🛑 Уважаемые клиенты! Данного холодильника нет в продаже, но мы предлагаем вам другие двухкамерные холодильники в торговом комплексе «Табылга»!...</p>

                <footer>
                  <Link to="/product-details" className="searcgPage-more">Ещё</Link>
                </footer>
              </div>
            </article>

            <article className="searcgPage-item grid grid-cols-1 md:grid-cols-[33.333%_66.666%] gap-y-5">
              <div className="searcgPage-media">
                <Link to="/product-details" aria-hidden="true" tabIndex={-1}>
                  <img className="searcgPage-image" src="https://www.tabilga.kg/wp-content/uploads/2022/08/Холодильник-двухкамерный-Snowcap-315-литров-1-1.jpg" alt="Холодильник двухкамерный Snowcap 315 литров" width="400" height="400" loading="lazy" />
                </Link>
              </div>

              <div className="searcgPage-body">
                <header>
                  <h4 className="searcgPage-item-title">
                    <Link to="/product-details">Холодильник двухкамерный Snowcap 315 литров</Link>
                  </h4>
                </header>

                <p className="searcgPage-excerpt">🛑 Уважаемые клиенты! Данного холодильника нет в продаже, но мы предлагаем вам другие двухкамерные холодильники в торговом комплексе «Табылга»!...</p>

                <footer>
                  <Link to="/product-details" className="searcgPage-more">Ещё</Link>
                </footer>
              </div>
            </article>

            <article className="searcgPage-item grid grid-cols-1 md:grid-cols-[33.333%_66.666%] gap-y-5">
              <div className="searcgPage-media">
                <Link to="/product-details" aria-hidden="true" tabIndex={-1}>
                  <img className="searcgPage-image" src="https://www.tabilga.kg/wp-content/uploads/2022/08/Холодильник-двухкамерный-Snowcap-315-литров-1.jpg" alt="Холодильник двухкамерный Snowcap 315 литров" width="400" height="400" loading="lazy" />
                </Link>
              </div>

              <div className="searcgPage-body">
                <header>
                  <h4 className="searcgPage-item-title">
                    <Link to="/product-details">Холодильник двухкамерный Snowcap 315 литров</Link>
                  </h4>
                </header>

                <p className="searcgPage-excerpt">🛑 Уважаемые клиенты! Данного холодильника нет в продаже, но мы предлагаем вам другие двухкамерные холодильники в торговом комплексе «Табылга»!...</p>

                <footer>
                  <Link to="/product-details" className="searcgPage-more">Ещё</Link>
                </footer>
              </div>
            </article>

            <article className="searcgPage-item grid grid-cols-1 md:grid-cols-[33.333%_66.666%] gap-y-5">
              <div className="searcgPage-media">
                <Link to="/product-details" aria-hidden="true" tabIndex={-1}>
                  <img className="searcgPage-image" src="https://www.tabilga.kg/wp-content/uploads/2022/07/Холодильник-двухкамерный-Beko-223-литра-1.jpg" alt="Холодильник двухкамерный Beko 223 литра" width="400" height="400" loading="lazy" />
                </Link>
              </div>

              <div className="searcgPage-body">
                <header>
                  <h4 className="searcgPage-item-title">
                    <Link to="/product-details">Холодильник двухкамерный Beko 223 литра</Link>
                  </h4>
                </header>

                <p className="searcgPage-excerpt">🛑 Уважаемые клиенты! Данного холодильника нет в продаже, но мы предлагаем вам другие двухкамерные холодильники в торговом комплексе «Табылга»!...</p>

                <footer>
                  <Link to="/product-details" className="searcgPage-more">Ещё</Link>
                </footer>
              </div>
            </article>

            <article className="searcgPage-item grid grid-cols-1 md:grid-cols-[33.333%_66.666%] gap-y-5">
              <div className="searcgPage-media">
                <Link to="/product-details" aria-hidden="true" tabIndex={-1}>
                  <img className="searcgPage-image" src="https://www.tabilga.kg/wp-content/uploads/2022/07/Холодильник-двухкамерный-Avest-340-литров-1.jpg" alt="Холодильник двухкамерный Avest 340 литров" width="400" height="400" loading="lazy" />
                </Link>
              </div>

              <div className="searcgPage-body">
                <header>
                  <h4 className="searcgPage-item-title">
                    <Link to="/product-details">Холодильник двухкамерный Avest 340 литров</Link>
                  </h4>
                </header>

                <p className="searcgPage-excerpt">🛑 Уважаемые клиенты! Данного холодильника нет в продаже, но мы предлагаем вам другие двухкамерные холодильники в торговом комплексе «Табылга»!...</p>

                <footer>
                  <Link to="/product-details" className="searcgPage-more">Ещё</Link>
                </footer>
              </div>
            </article>
          </div>

          <nav className="searcgPage-pagination" aria-label="Записи">
            <Link to="#" className="searcgPage-pagination-link">
              <i className="fas fa-angle-left" aria-hidden="true"></i> Прошлые публикации
            </Link>
          </nav>
        </div>
      </section>
    </>
  );
}

export default SearchPage;
