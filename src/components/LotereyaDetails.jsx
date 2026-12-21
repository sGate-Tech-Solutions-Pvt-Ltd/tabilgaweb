import { Link } from "react-router";

function LotereyaDetails() {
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
                <Link to="/Lotereya" title="Лотерея">Лотерея</Link>
                <span className="ProductDetail-pagecrumbs-separator">»</span>
              </li>
              <li>
                <Link to="/LotereyaDetails" aria-current="page">ЭСКЕРТЕБИЗ: БАЙГЕ ОЙНОТУУ 21-ДЕКАБРДА</Link>
              </li>
            </ol>
          </nav>
        </div>
      </section>

      <section className="LotereyaDetails">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-[30px] gap-y-10">
            <main className="lg:col-span-8">
              <article className="LotereyaDetails-post">
                <header className="LotereyaDetails-header">
                  <h1 className="LotereyaDetails-title">🔔 ЭСКЕРТЕБИЗ: БАЙГЕ ОЙНОТУУ 21-ДЕКАБРДА СААТ 19:00ДО ӨТӨТ</h1>
                  <div className="LotereyaDetails-meta">
                    <Link to="#">Store Manager2</Link>
                    <span className="LotereyaDetails-meta-sep">|</span>
                    <time dateTime="2026-12-04T18:11:02+00:00">04/12/2026</time>
                  </div>
                </header>

                <div className="LotereyaDetails-content grid grid-cols-1 gap-5">
                  <h2 className="LotereyaDetails-heading">🔔 ЭСКЕРТЕБИЗ: БАЙГЕ ОЙНОТУУ 21-ДЕКАБРДА СААТ 19:00ДО ӨТӨТ</h2>

                  <figure className="LotereyaDetails-image">
                    <img
                      src="https://www.tabilga.kg/wp-content/uploads/2026/12/lotereya-21dec-reminder-kg.jpg"
                      alt="Эскертебиз: байге ойнотуу 21-декабрда"
                      loading="lazy"
                    />
                  </figure>

                  <div className="LotereyaDetails-text">
                    <p>Достор, «Табылга» СБнун эң жаңы жылдык окуясы абдан жакын! 🎄</p>
                    <p>
                      📅 <strong>Качан:</strong> 21-декабрда, саат 19:00до
                      <br />
                      📍 <strong>Кайда:</strong> «Табылга» СБнун парковкасында (Бишкек шаары, Жибек-Жолу проспектиси, 124)
                      <br />
                      🏆 <strong>Эмне ойнотулат:</strong> жаңы Changan X5 Plus жана башка байгелер
                    </p>
                    <p>
                      Алдын ала келиңиз, жылуураак кийиниңиз жана лотерея билетиңизди алып келиңиз — баарын чогуу, жаңы
                      жылдык отторду астында ойнотобуз ✨
                    </p>
                    <p>Бардык катышуучуларга ийгилик! 🍀</p>
                  </div>

                  <hr className="LotereyaDetails-divider" />

                  <h2 className="LotereyaDetails-heading">🔔 НАПОМИНАЕМ: РОЗЫГРЫШ ЛОТЕРЕИ СОСТОИТСЯ 21 ДЕКАБРЯ В 19:00</h2>

                  <figure className="LotereyaDetails-image">
                    <img
                      src="https://www.tabilga.kg/wp-content/uploads/2026/12/lotereya-21dec-reminder-ru.jpg"
                      alt="Напоминаем: розыгрыш 21 декабря в 19:00"
                      loading="lazy"
                    />
                  </figure>

                  <div className="LotereyaDetails-text">
                    <p>Друзья, самое новогоднее событие ТК «Табылга» уже совсем близко! 🎄</p>
                    <p>
                      📅 <strong>Когда:</strong> 21 декабря, в 19:00
                      <br />
                      📍 <strong>Где:</strong> на парковке у торгового комплекса «Табылга» (г. Бишкек, проспект Жибек-Жолу, 124)
                      <br />
                      🏆 <strong>Что разыгрываем:</strong> новый Changan X5 Plus и другие призы
                    </p>
                    <p>
                      Приходите заранее, оденьтесь потеплее и возьмите с собой лотерейный билет — разыграем всё вместе,
                      под новогодние огни ✨
                    </p>
                    <p>Удачи всем участникам! 🍀</p>
                  </div>
                </div>

                <footer className="LotereyaDetails-footer">
                  Теги:
                  <Link to="#" className="LotereyaDetails-tag">Лотерея</Link>
                  <Link to="#" className="LotereyaDetails-tag">Розыгрыш</Link>
                </footer>
              </article>

              <div className="LotereyaDetails-author">
                <h4 className="LotereyaDetails-author-name">
                  <Link to="#">Store Manager2</Link>
                </h4>
              </div>

              <nav className="LotereyaDetails-nav grid grid-cols-1 sm:grid-cols-2 gap-[30px]" aria-label="Записи">
                <Link to="#" className="LotereyaDetails-nav-link is-prev" rel="prev">
                  <span className="sr-only">Предыдущая</span>
                  <i className="fas fa-chevron-left" aria-hidden="true"></i>
                  <span className="LotereyaDetails-nav-text">Предыдущая</span>
                  <span className="LotereyaDetails-nav-title">
                    🎄 ЛОТЕРЕЯ БИЛЕТИНИН БАРДЫК ЭЭЛЕРИ — СИЗДИ 21-ДЕКАБРДА СААТ 19:00ДО КҮТӨБҮЗ!
                  </span>
                </Link>
              </nav>

              <div className="LotereyaDetails-related">
                <h4 className="LotereyaDetails-related-heading">Related Posts</h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-[30px] gap-y-6">
                  <div className="grid grid-cols-[120px_1fr] gap-x-5">
                    <figure className="LotereyaDetails-related-thumb">
                      <Link to="#" aria-hidden="true" tabIndex={-1}>
                        <img src="https://www.tabilga.kg/wp-content/uploads/2026/12/lotereya-21dec-ticket-holders-kg-wide-150x85.jpg" alt="" width="150" height="85" loading="lazy" />
                      </Link>
                    </figure>
                    <div>
                      <time className="LotereyaDetails-related-date" dateTime="2026-12-04T18:10:53+00:00">04/12/2026</time>
                      <h6 className="LotereyaDetails-related-title">
                        <Link to="#">🎄 ЛОТЕРЕЯ БИЛЕТИНИН БАРДЫК ЭЭЛЕРИ — СИЗДИ 21-ДЕКАБРДА СААТ 19:00ДО КҮТӨБҮЗ!</Link>
                      </h6>
                    </div>
                  </div>

                  <div className="grid grid-cols-[120px_1fr] gap-x-5">
                    <figure className="LotereyaDetails-related-thumb">
                      <Link to="#" aria-hidden="true" tabIndex={-1}>
                        <img src="https://www.tabilga.kg/wp-content/uploads/2026/10/ly-prize-car-150x85.png" alt="" width="150" height="85" loading="lazy" />
                      </Link>
                    </figure>
                    <div>
                      <time className="LotereyaDetails-related-date" dateTime="2026-10-01T12:00:00+00:00">01/10/2026</time>
                      <h6 className="LotereyaDetails-related-title">
                        <Link to="#">🚗 «Табылга» ТКсынын жаңы лотереясынын башкы байгеси — жаңы Changan X5 Plus!</Link>
                      </h6>
                    </div>
                  </div>

                  <div className="grid grid-cols-[120px_1fr] gap-x-5">
                    <figure className="LotereyaDetails-related-thumb">
                      <Link to="#" aria-hidden="true" tabIndex={-1}>
                        <img src="https://www.tabilga.kg/wp-content/uploads/2026/10/ly-prize-washer-kg-150x85.jpeg" alt="" width="150" height="85" loading="lazy" />
                      </Link>
                    </figure>
                    <div>
                      <time className="LotereyaDetails-related-date" dateTime="2026-10-01T11:00:00+00:00">01/10/2026</time>
                      <h6 className="LotereyaDetails-related-title">
                        <Link to="#">🎄🎁 «ТАБЫЛГА» СБрунда ЖАҢЫ ЖЫЛДЫК ЛОТЕРЕЯНЫН БАЙГЕЛЕРИ!</Link>
                      </h6>
                    </div>
                  </div>

                  <div className="grid grid-cols-[120px_1fr] gap-x-5">
                    <figure className="LotereyaDetails-related-thumb">
                      <Link to="#" aria-hidden="true" tabIndex={-1}>
                        <img src="https://www.tabilga.kg/wp-content/uploads/2026/10/ly-new-kg-1-150x85.jpg" alt="" width="150" height="85" loading="lazy" />
                      </Link>
                    </figure>
                    <div>
                      <time className="LotereyaDetails-related-date" dateTime="2026-10-01T10:00:00+00:00">01/10/2026</time>
                      <h6 className="LotereyaDetails-related-title">
                        <Link to="#">🎄🎉 5-ОКТЯБРДА — «ТАБЫЛГА» ТКСЫНДА ЖАҢЫ ЛОТЕРЕЯ!</Link>
                      </h6>
                    </div>
                  </div>
                </div>
              </div>
            </main>

            <aside className="LotereyaDetails-sidebar lg:col-span-4">
              <div className="LotereyaDetails-widget">
                <form className="LotereyaDetails-search grid grid-cols-[1fr_auto] gap-2.5" role="search" onSubmit={(event) => event.preventDefault()}>
                  <label>
                    <span className="sr-only">Search for:</span>
                    <input type="search" className="LotereyaDetails-search-field" placeholder="Введите поиск по ключевым словам" name="s" />
                  </label>
                  <button type="submit" className="LotereyaDetails-search-button" aria-label="Поиск">
                    <i className="fas fa-search" aria-hidden="true"></i>
                  </button>
                </form>
              </div>

              <div className="LotereyaDetails-widget">
                <h4 className="LotereyaDetails-widget-title">Свежие записи</h4>
                <ul className="LotereyaDetails-links">
                  <li><Link to="/LotereyaDetails">🔔 ЭСКЕРТЕБИЗ: БАЙГЕ ОЙНОТУУ 21-ДЕКАБРДА СААТ 19:00ДО ӨТӨТ</Link></li>
                  <li><Link to="#">🎄 ЛОТЕРЕЯ БИЛЕТИНИН БАРДЫК ЭЭЛЕРИ — СИЗДИ 21-ДЕКАБРДА СААТ 19:00ДО КҮТӨБҮЗ!</Link></li>
                  <li><Link to="#">🚗 «Табылга» ТКсынын жаңы лотереясынын башкы байгеси — жаңы Changan X5 Plus!</Link></li>
                  <li><Link to="#">🎄🎁 «ТАБЫЛГА» СБрунда ЖАҢЫ ЖЫЛДЫК ЛОТЕРЕЯНЫН БАЙГЕЛЕРИ!</Link></li>
                  <li><Link to="#">🎄🎉 5-ОКТЯБРДА — «ТАБЫЛГА» ТКСЫНДА ЖАҢЫ ЛОТЕРЕЯ!</Link></li>
                </ul>
              </div>

              <div className="LotereyaDetails-widget">
                <h4 className="LotereyaDetails-widget-title">Архивы</h4>
                <ul className="LotereyaDetails-links">
                  <li><Link to="#">Декабрь 2026</Link></li>
                  <li><Link to="#">Октябрь 2026</Link></li>
                  <li><Link to="#">Сентябрь 2026</Link></li>
                  <li><Link to="#">Август 2026</Link></li>
                  <li><Link to="#">Июль 2026</Link></li>
                  <li><Link to="#">Май 2026</Link></li>
                  <li><Link to="#">Январь 2026</Link></li>
                  <li><Link to="#">Декабрь 2025</Link></li>
                  <li><Link to="#">Ноябрь 2025</Link></li>
                  <li><Link to="#">Октябрь 2025</Link></li>
                  <li><Link to="#">Сентябрь 2025</Link></li>
                  <li><Link to="#">Август 2025</Link></li>
                  <li><Link to="#">Январь 2025</Link></li>
                  <li><Link to="#">Июль 2024</Link></li>
                  <li><Link to="#">Июнь 2024</Link></li>
                  <li><Link to="#">Март 2022</Link></li>
                </ul>
              </div>

              <div className="LotereyaDetails-widget">
                <h4 className="LotereyaDetails-widget-title">Рубрики</h4>
                <ul className="LotereyaDetails-links">
                  <li><Link to="/Charity">Благотворительность</Link></li>
                  <li className="is-current"><Link to="/Lotereya">Лотерея</Link></li>
                </ul>
              </div>

              <div className="LotereyaDetails-widget">
                <h4 className="LotereyaDetails-widget-title">Теги</h4>
                <div className="LotereyaDetails-tagcloud">
                  <Link to="#" className="LotereyaDetails-cloud-tag" aria-label="Благотворительность (9 элементов)">Благотворительность</Link>
                  <Link to="#" className="LotereyaDetails-cloud-tag" aria-label="Делай добро (9 элементов)">Делай добро</Link>
                  <Link to="#" className="LotereyaDetails-cloud-tag" aria-label="Итоги (3 элемента)">Итоги</Link>
                  <Link to="#" className="LotereyaDetails-cloud-tag" aria-label="Лотерея (34 элемента)">Лотерея</Link>
                  <Link to="#" className="LotereyaDetails-cloud-tag" aria-label="Объявление (5 элементов)">Объявление</Link>
                  <Link to="#" className="LotereyaDetails-cloud-tag" aria-label="Розыгрыш (16 элементов)">Розыгрыш</Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}

export default LotereyaDetails;
