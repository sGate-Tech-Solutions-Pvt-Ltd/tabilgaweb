import { Link } from "react-router";

function Lotereya() {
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
                <Link to="/Lotereya" title="Лотерея" aria-current="page">Лотерея</Link>
                <span className="ProductDetail-pagecrumbs-separator">»</span>
              </li>
            </ol>
          </nav>
        </div>
      </section>

      <section className="charity">
        <div className="container">
          <header className="charity-header">
            <h1 className="charity-heading">Лотерея</h1>
          </header>

          <div className="charity-banners flex justify-center gap-[30px]">
            <a className="charity-banner" href="https://www.tabilga.kg/itogi-provedennoj-loterei-ijun-2024/">
              <img src="https://www.tabilga.kg/wp-content/uploads/2024/10/lottery-icon-1.png" alt="Итоги проведенной лотереи, июнь 2024" loading="lazy" />
            </a>
            <a className="charity-banner" href="https://www.tabilga.kg/itogi-provedennoj-loterei-lotereja-2024-2/">
              <img src="https://www.tabilga.kg/wp-content/uploads/2024/10/lottery-icon-2.png" alt="Итоги проведенной лотереи 2024" loading="lazy" />
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-[30px] gap-y-10">
            <main className="lg:col-span-8">
              <div className="charity-posts grid grid-cols-1">
                <article className="charity-post">
                  <header>
                    <h3 className="charity-post-title">
                      <Link to="/LotereyaDetails">🔔 ЭСКЕРТЕБИЗ: БАЙГЕ ОЙНОТУУ 21-ДЕКАБРДА СААТ 19:00ДО ӨТӨТ</Link>
                    </h3>
                    <div className="charity-meta">
                      <Link to="#">Store Manager2</Link>
                      <span className="charity-meta-sep">|</span>
                      <time dateTime="2026-12-04T18:11:02+00:00">04/12/2026</time>
                    </div>
                  </header>

                  <figure className="charity-thumb">
                    <Link to="/LotereyaDetails" aria-hidden="true" tabIndex={-1}>
                      <img src="https://www.tabilga.kg/wp-content/uploads/2026/12/lotereya-21dec-reminder-kg-wide-1170x650.jpg" alt="" width="1170" height="650" loading="lazy" />
                    </Link>
                  </figure>

                  <p className="charity-excerpt">🔔 ЭСКЕРТЕБИЗ: БАЙГЕ ОЙНОТУУ 21-ДЕКАБРДА СААТ 19:00ДО ӨТӨТ Достор, «Табылга» СБнун эң жаңы жылдык окуясы абдан жакын! 🎄 📅 Качан: 21-декабрда, саат 19:00до 📍 Кайда: «Табылга» СБнун парковкасында (Бишкек шаары, Жибек-Жолу проспектиси, 124) 🏆 Эмне ойнотулат: жаңы Changan X5 Plus жана башка байгелер Алдын ала келиңиз, жылуураак кийиниңиз жана лотерея...</p>

                  <footer className="charity-post-footer">
                    <Link to="/LotereyaDetails" className="charity-more">Подробнее</Link>
                  </footer>
                </article>

                <article className="charity-post">
                  <header>
                    <h3 className="charity-post-title">
                      <Link to="/LotereyaDetails">🎄 ЛОТЕРЕЯ БИЛЕТИНИН БАРДЫК ЭЭЛЕРИ — СИЗДИ 21-ДЕКАБРДА СААТ 19:00ДО КҮТӨБҮЗ!</Link>
                    </h3>
                    <div className="charity-meta">
                      <Link to="#">Store Manager2</Link>
                      <span className="charity-meta-sep">|</span>
                      <time dateTime="2026-12-04T18:10:53+00:00">04/12/2026</time>
                    </div>
                  </header>

                  <figure className="charity-thumb">
                    <Link to="/LotereyaDetails" aria-hidden="true" tabIndex={-1}>
                      <img src="https://www.tabilga.kg/wp-content/uploads/2026/12/lotereya-21dec-ticket-holders-kg-wide-1170x650.jpg" alt="" width="1170" height="650" loading="lazy" />
                    </Link>
                  </figure>

                  <p className="charity-excerpt">🎄 ЛОТЕРЕЯ БИЛЕТИНИН БАРДЫК ЭЭЛЕРИ — СИЗДИ 21-ДЕКАБРДА СААТ 19:00ДО КҮТӨБҮЗ! Урматтуу «Табылга» СБнун лотереясынын катышуучулары! ✨ Көптөн күткөн күн жакындап калды: 21-декабрда саат 19:00до башкы байге — жаңы Changan X5 Plus 🚗 жана башка баалуу байгелер ойнотулат 🎁 Колуңузда лотерея билети болсо, муну биздин майрамга жеке чакыруу деп эсептеңиз!...</p>

                  <footer className="charity-post-footer">
                    <Link to="/LotereyaDetails" className="charity-more">Подробнее</Link>
                  </footer>
                </article>

                <article className="charity-post">
                  <header>
                    <h3 className="charity-post-title">
                      <Link to="/LotereyaDetails">🚗 «Табылга» ТКсынын жаңы лотереясынын башкы байгеси — жаңы Changan X5 Plus!</Link>
                    </h3>
                    <div className="charity-meta">
                      <Link to="#">Store Manager2</Link>
                      <span className="charity-meta-sep">|</span>
                      <time dateTime="2026-10-01T12:00:00+00:00">01/10/2026</time>
                    </div>
                  </header>

                  <figure className="charity-thumb">
                    <Link to="/LotereyaDetails" aria-hidden="true" tabIndex={-1}>
                      <img src="https://www.tabilga.kg/wp-content/uploads/2026/10/ly-prize-car-1170x650.png" alt="" width="1170" height="650" loading="lazy" />
                    </Link>
                  </figure>

                  <p className="charity-excerpt">Дал ушул Changan X5 Plus «Табылга» ТКсынын жаңы лотереясынын башкы байгеси болот! Именно этот Changan X5 Plus станет главным призом новой лотереи ТК «Табылга»!</p>

                  <footer className="charity-post-footer">
                    <Link to="/LotereyaDetails" className="charity-more">Подробнее</Link>
                  </footer>
                </article>

                <article className="charity-post">
                  <header>
                    <h3 className="charity-post-title">
                      <Link to="/LotereyaDetails">🎄🎁 «ТАБЫЛГА» СБрунда ЖАҢЫ ЖЫЛДЫК ЛОТЕРЕЯНЫН БАЙГЕЛЕРИ!</Link>
                    </h3>
                    <div className="charity-meta">
                      <Link to="#">Store Manager2</Link>
                      <span className="charity-meta-sep">|</span>
                      <time dateTime="2026-10-01T11:00:00+00:00">01/10/2026</time>
                    </div>
                  </header>

                  <figure className="charity-thumb">
                    <Link to="/LotereyaDetails" aria-hidden="true" tabIndex={-1}>
                      <img src="https://www.tabilga.kg/wp-content/uploads/2026/10/ly-prize-washer-kg-1170x650.jpeg" alt="" width="1170" height="650" loading="lazy" />
                    </Link>
                  </figure>

                  <p className="charity-excerpt">Жаңы жылдык лотереяда үй-бүлөңүз үчүн керектүү жана пайдалуу белектер ойнотулат. Ал эми башкы байге — жаңы Changan X5 Plus 2025-жылкы унаасы! В рамках новогодней лотереи вас ждут полезные подарки для дома. А главный приз — новый Changan X5 Plus 2025 года!</p>

                  <footer className="charity-post-footer">
                    <Link to="/LotereyaDetails" className="charity-more">Подробнее</Link>
                  </footer>
                </article>

                <article className="charity-post">
                  <header>
                    <h3 className="charity-post-title">
                      <Link to="/LotereyaDetails">🎄🎉 5-ОКТЯБРДА — «ТАБЫЛГА» ТКСЫНДА ЖАҢЫ ЛОТЕРЕЯ!</Link>
                    </h3>
                    <div className="charity-meta">
                      <Link to="#">Store Manager2</Link>
                      <span className="charity-meta-sep">|</span>
                      <time dateTime="2026-10-01T10:00:00+00:00">01/10/2026</time>
                    </div>
                  </header>

                  <figure className="charity-thumb">
                    <Link to="/LotereyaDetails" aria-hidden="true" tabIndex={-1}>
                      <img src="https://www.tabilga.kg/wp-content/uploads/2026/10/ly-new-kg-1-1170x650.jpg" alt="" width="1170" height="650" loading="lazy" />
                    </Link>
                  </figure>

                  <p className="charity-excerpt">Лотерея 20-декабрга чейин уланат. СУПЕРБАЙГЕ — ЖАҢЫ CHANGAN X5 PLUS 2025-ЖЫЛКЫ УНААСЫ! Лотерея продлится до 20 декабря. Суперприз — новый Changan X5 Plus 2025 года!</p>

                  <footer className="charity-post-footer">
                    <Link to="/LotereyaDetails" className="charity-more">Подробнее</Link>
                  </footer>
                </article>

                <article className="charity-post">
                  <header>
                    <h3 className="charity-post-title">
                      <Link to="/LotereyaDetails">🎉 «Табылгада» лотерея кандай өттү? (1080p, LED)</Link>
                    </h3>
                    <div className="charity-meta">
                      <Link to="#">Store Manager2</Link>
                      <span className="charity-meta-sep">|</span>
                      <time dateTime="2026-09-29T17:00:00+00:00">29/09/2026</time>
                    </div>
                  </header>

                  <figure className="charity-thumb">
                    <Link to="/LotereyaDetails" aria-hidden="true" tabIndex={-1}>
                      <img src="https://www.tabilga.kg/wp-content/uploads/2026/10/ly-razygrysh-01-1170x650.jpg" alt="" width="1170" height="650" loading="lazy" />
                    </Link>
                  </figure>

                  <p className="charity-excerpt">2026-жылдын 28-сентябрында «Табылгада» биздин жайкы лотереянын жыйынтыктоочу утушу болуп өттү. Запись розыгрыша 28 сентября: камера у сцены, LED, 1080p.</p>

                  <footer className="charity-post-footer">
                    <Link to="/LotereyaDetails" className="charity-more">Подробнее</Link>
                  </footer>
                </article>

                <article className="charity-post">
                  <header>
                    <h3 className="charity-post-title">
                      <Link to="/LotereyaDetails">🎉 «Табылгада» лотерея кандай өттү? (4K, телефон)</Link>
                    </h3>
                    <div className="charity-meta">
                      <Link to="#">Store Manager2</Link>
                      <span className="charity-meta-sep">|</span>
                      <time dateTime="2026-09-29T16:00:00+00:00">29/09/2026</time>
                    </div>
                  </header>

                  <figure className="charity-thumb">
                    <Link to="/LotereyaDetails" aria-hidden="true" tabIndex={-1}>
                      <img src="https://www.tabilga.kg/wp-content/uploads/2026/10/ly-razygrysh-01-1170x650.jpg" alt="" width="1170" height="650" loading="lazy" />
                    </Link>
                  </figure>

                  <p className="charity-excerpt">2026-жылдын 28-сентябрында «Табылгада» биздин жайкы лотереянын жыйынтыктоочу утушу болуп өттү. Запись розыгрыша 28 сентября: съёмка с телефона, 4K.</p>

                  <footer className="charity-post-footer">
                    <Link to="/LotereyaDetails" className="charity-more">Подробнее</Link>
                  </footer>
                </article>

                <article className="charity-post">
                  <header>
                    <h3 className="charity-post-title">
                      <Link to="/LotereyaDetails">🎉 «Табылгада» лотерея кандай өттү? (4K, дрон)</Link>
                    </h3>
                    <div className="charity-meta">
                      <Link to="#">Store Manager2</Link>
                      <span className="charity-meta-sep">|</span>
                      <time dateTime="2026-09-29T15:00:00+00:00">29/09/2026</time>
                    </div>
                  </header>

                  <figure className="charity-thumb">
                    <Link to="/LotereyaDetails" aria-hidden="true" tabIndex={-1}>
                      <img src="https://www.tabilga.kg/wp-content/uploads/2026/10/ly-razygrysh-01-1170x650.jpg" alt="" width="1170" height="650" loading="lazy" />
                    </Link>
                  </figure>

                  <p className="charity-excerpt">2026-жылдын 28-сентябрында «Табылгада» биздин жайкы лотереянын жыйынтыктоочу утушу болуп өттү. Запись розыгрыша 28 сентября: съёмка с дрона, 4K.</p>

                  <footer className="charity-post-footer">
                    <Link to="/LotereyaDetails" className="charity-more">Подробнее</Link>
                  </footer>
                </article>

                <article className="charity-post">
                  <header>
                    <h3 className="charity-post-title">
                      <Link to="/LotereyaDetails">🚗🎉 «Табылга» СБнун башкы байгесинин жеңүүчүсү!</Link>
                    </h3>
                    <div className="charity-meta">
                      <Link to="#">Store Manager2</Link>
                      <span className="charity-meta-sep">|</span>
                      <time dateTime="2026-09-29T14:00:00+00:00">29/09/2026</time>
                    </div>
                  </header>

                  <figure className="charity-thumb">
                    <Link to="/LotereyaDetails" aria-hidden="true" tabIndex={-1}>
                      <img src="https://www.tabilga.kg/wp-content/uploads/2026/10/ly-avto-01-1170x650.jpg" alt="" width="1170" height="650" loading="lazy" />
                    </Link>
                  </figure>

                  <p className="charity-excerpt">«Табылга» СБнун жайкы лотереясында башкы байгенин — Changan X5 Plus үлгүсүндөгү унаанын бактылуу ээси аныкталды! В летней лотерее ТК «Табылга» определилась счастливая обладательница главного приза — автомобиля Changan X5 Plus!</p>

                  <footer className="charity-post-footer">
                    <Link to="/LotereyaDetails" className="charity-more">Подробнее</Link>
                  </footer>
                </article>

                <article className="charity-post">
                  <header>
                    <h3 className="charity-post-title">
                      <Link to="/LotereyaDetails">🎉 «ТАБЫЛГА» ТКСЫНДАГЫ ЖАЙКЫ ЛОТЕРЕЯНЫН ЖЕҢҮҮЧҮЛӨРҮНҮН ЖАЛПЫ ТИЗМЕСИ</Link>
                    </h3>
                    <div className="charity-meta">
                      <Link to="#">Store Manager2</Link>
                      <span className="charity-meta-sep">|</span>
                      <time dateTime="2026-09-29T13:00:00+00:00">29/09/2026</time>
                    </div>
                  </header>

                  <p className="charity-excerpt">2026-жылдын 28-сентябрында саат 19:00дө лотереянын утуш ойнотулушу болуп өттү. Бардык жеңүүчүлөрдү татыктуу байгелери менен куттуктайбыз! 28 сентября 2026 года в 19:00 состоялся розыгрыш лотереи. Поздравляем всех победителей с заслуженными призами!</p>

                  <footer className="charity-post-footer">
                    <Link to="/LotereyaDetails" className="charity-more">Подробнее</Link>
                  </footer>
                </article>
              </div>

              <nav className="charity-pagination" aria-label="Записи">
                <Link to="#" className="charity-pagination-link">
                  <i className="fas fa-angle-left" aria-hidden="true"></i> Прошлые публикации
                </Link>
              </nav>
            </main>

            <aside className="charity-sidebar lg:col-span-4">
              <div className="charity-widget">
                <form className="charity-search grid grid-cols-[1fr_auto] gap-2.5" role="search" onSubmit={(event) => event.preventDefault()}>
                  <label>
                    <span className="sr-only">Search for:</span>
                    <input type="search" className="charity-search-field" placeholder="Введите поиск по ключевым словам" name="s" />
                  </label>
                  <button type="submit" className="charity-search-button" aria-label="Поиск">
                    <i className="fas fa-search" aria-hidden="true"></i>
                  </button>
                </form>
              </div>

              <div className="charity-widget">
                <h4 className="charity-widget-title">Свежие записи</h4>
                <ul className="charity-links">
                  <li><Link to="#">🔔 ЭСКЕРТЕБИЗ: БАЙГЕ ОЙНОТУУ 21-ДЕКАБРДА СААТ 19:00ДО ӨТӨТ</Link></li>
                  <li><Link to="#">🎄 ЛОТЕРЕЯ БИЛЕТИНИН БАРДЫК ЭЭЛЕРИ — СИЗДИ 21-ДЕКАБРДА СААТ 19:00ДО КҮТӨБҮЗ!</Link></li>
                  <li><Link to="#">🚗 «Табылга» ТКсынын жаңы лотереясынын башкы байгеси — жаңы Changan X5 Plus!</Link></li>
                  <li><Link to="#">🎄🎁 «ТАБЫЛГА» СБрунда ЖАҢЫ ЖЫЛДЫК ЛОТЕРЕЯНЫН БАЙГЕЛЕРИ!</Link></li>
                  <li><Link to="#">🎄🎉 5-ОКТЯБРДА — «ТАБЫЛГА» ТКСЫНДА ЖАҢЫ ЛОТЕРЕЯ!</Link></li>
                </ul>
              </div>

              <div className="charity-widget">
                <h4 className="charity-widget-title">Архивы</h4>
                <ul className="charity-links">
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

              <div className="charity-widget">
                <h4 className="charity-widget-title">Рубрики</h4>
                <ul className="charity-links">
                  <li><Link to="/Charity">Благотворительность</Link></li>
                  <li className="is-current"><Link to="/Lotereya" aria-current="page">Лотерея</Link></li>
                </ul>
              </div>

              <div className="charity-widget">
                <h4 className="charity-widget-title">Теги</h4>
                <div className="charity-tagcloud">
                  <Link to="#" className="charity-tag" aria-label="Благотворительность (9 элементов)">Благотворительность</Link>
                  <Link to="#" className="charity-tag" aria-label="Делай добро (9 элементов)">Делай добро</Link>
                  <Link to="#" className="charity-tag" aria-label="Итоги (3 элемента)">Итоги</Link>
                  <Link to="#" className="charity-tag" aria-label="Лотерея (34 элемента)">Лотерея</Link>
                  <Link to="#" className="charity-tag" aria-label="Объявление (5 элементов)">Объявление</Link>
                  <Link to="#" className="charity-tag" aria-label="Розыгрыш (16 элементов)">Розыгрыш</Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}

export default Lotereya;
