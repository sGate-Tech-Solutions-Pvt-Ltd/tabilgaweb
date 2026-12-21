import { Link } from "react-router";

function Charity() {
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
                <Link to="/dvuhkamernye-holodilniki" title="Купить Холодильник в Бишкеке" aria-current="page">category</Link>
                <span className="ProductDetail-pagecrumbs-separator">»</span>
              </li>
              <li>
                <Link to="/dvuhkamernye-holodilniki" title="Купить Холодильник в Бишкеке" aria-current="page">Благотворительность</Link>
                <span className="ProductDetail-pagecrumbs-separator">»</span>
              </li>
            </ol>
          </nav>
        </div>
      </section>

      <section className="charity">
        <div className="container">
          <header className="charity-header">
            <h1 className="charity-heading">Рубрика: Благотворительность</h1>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-[30px] gap-y-10">
            <main className="lg:col-span-8">
              <div className="charity-posts grid grid-cols-1">
                <article className="charity-post">
                  <header>
                    <h3 className="charity-post-title">
                      <Link to="/CharityDetails">🛡️ Кичинекей Илгизге биздин коргообуз керек!</Link>
                    </h3>
                    <div className="charity-meta">
                      <Link to="#">Store Manager2</Link>
                      <span className="charity-meta-sep">|</span>
                      <time dateTime="2026-01-17T10:26:36+00:00">17/01/2026</time>
                    </div>
                  </header>

                  <figure className="charity-thumb">
                    <Link to="/CharityDetails" aria-hidden="true" tabIndex={-1}>
                      <img src="https://www.tabilga.kg/wp-content/uploads/2025/12/2-1170x650.png" alt="" width="1170" height="650" loading="lazy" />
                    </Link>
                  </figure>

                  <p className="charity-excerpt">Юлдашев бир тууган агалардын окуясы: улуу агасы кичүүсүн сактоо үчүн жардам сурайт ✨ «Эми сен улуусуң. Аны коргой бер».Бул сөздөрдү Жалил 12 жашында Илгиз төрөлгөндө укту. Бул анын миссиясы, анын сыймыгы болчу. Ал инисине басып жүрүүнү үйрөткөн, короодо коргогон, үлгү болгон. Бүгүн Жалилге 20 жаш, жана ал инисинин диагнозу жана...</p>

                  <footer className="charity-post-footer">
                    <Link to="/CharityDetails" className="charity-more">Подробнее</Link>
                  </footer>
                </article>

                <article className="charity-post">
                  <header>
                    <h3 className="charity-post-title">
                      <Link to="/CharityDetails">Один рывок отделяет Ильгиза от жизни! Мы прошли полпути</Link>
                    </h3>
                    <div className="charity-meta">
                      <Link to="#">Store Manager2</Link>
                      <span className="charity-meta-sep">|</span>
                      <time dateTime="2025-12-30T05:33:30+00:00">30/12/2025</time>
                    </div>
                  </header>

                  <figure className="charity-thumb">
                    <Link to="/CharityDetails" aria-hidden="true" tabIndex={-1}>
                      <img src="https://www.tabilga.kg/wp-content/uploads/2025/12/003-1170x650.jpg" alt="" width="1170" height="650" loading="lazy" />
                    </Link>
                  </figure>

                  <p className="charity-excerpt">На счету Ильгиза уже $56,748, но до спасения не хватает еще $68,252. Мы не имеем права оставить его одного за полшага до победы. Ваша помощь сегодня — это его жизнь завтра.</p>

                  <footer className="charity-post-footer">
                    <Link to="/CharityDetails" className="charity-more">Подробнее</Link>
                  </footer>
                </article>

                <article className="charity-post">
                  <header>
                    <h3 className="charity-post-title">
                      <Link to="/CharityDetails">Срочный сбор: мама Ильгиза Юлдашева просит помочь спасти жизнь сына</Link>
                    </h3>
                    <div className="charity-meta">
                      <Link to="#">Store Manager2</Link>
                      <span className="charity-meta-sep">|</span>
                      <time dateTime="2025-12-28T01:00:15+00:00">28/12/2025</time>
                    </div>
                  </header>

                  <figure className="charity-thumb">
                    <Link to="/CharityDetails" aria-hidden="true" tabIndex={-1}>
                      <img src="https://www.tabilga.kg/wp-content/uploads/2025/12/2-1170x650.png" alt="" width="1170" height="650" loading="lazy" />
                    </Link>
                  </figure>

                  <p className="charity-excerpt">✨ Мама Ильгиза, Ырыс, каждый день живет с осознанием того, что время уходит. Еще год назад ее сын бегал во дворе и мечтал о космосе. Сегодня он не отходит от капельницы. Прямо сейчас Ильгизу нужны не просто наши эмоции. Ему нужен «билет» в жизнь, который продается только за деньги. https://www.youtube.com/watch?v=-fPjLEqs5AM...</p>

                  <footer className="charity-post-footer">
                    <Link to="/CharityDetails" className="charity-more">Подробнее</Link>
                  </footer>
                </article>

                <article className="charity-post">
                  <header>
                    <h3 className="charity-post-title">
                      <Link to="/CharityDetails">Шашылыш чогуу жыйноо: Илгизге (8 жаш) операция керек</Link>
                    </h3>
                    <div className="charity-meta">
                      <Link to="#">Store Manager2</Link>
                      <span className="charity-meta-sep">|</span>
                      <time dateTime="2025-12-22T02:00:09+00:00">22/12/2025</time>
                    </div>
                  </header>

                  <figure className="charity-thumb">
                    <Link to="/CharityDetails" aria-hidden="true" tabIndex={-1}>
                      <img src="https://www.tabilga.kg/wp-content/uploads/2025/12/2-1170x650.png" alt="" width="1170" height="650" loading="lazy" />
                    </Link>
                  </figure>

                  <p className="charity-excerpt">Үнсүз калууга болбогон реалдуулук Социалдык тармактар көбүнчө жашоонун сулуу жагын көрсөтөт. Бирок онкологиялык оорунун реалдуулугу — бул ооруканалардын палаталары, тамчылаткычтар жана жашоого көз каранды чечимдерди күтүү. Бул реалдуулукту Жалил — Илгиз Юлдашевдин улуу агасы көрсөтөт.Оюнчуктардын ордуна - тамчылаткычтар. 🏥 Мектеп формасынын ордуна - ооруканадагы пижама. Каникулга пландардын ордуна - аман...</p>

                  <footer className="charity-post-footer">
                    <Link to="/CharityDetails" className="charity-more">Подробнее</Link>
                  </footer>
                </article>

                <article className="charity-post">
                  <header>
                    <h3 className="charity-post-title">
                      <Link to="/CharityDetails">💖Срочный сбор: Ильгизу (8 лет) требуется трансплантация костного мозга</Link>
                    </h3>
                    <div className="charity-meta">
                      <Link to="#">Store Manager2</Link>
                      <span className="charity-meta-sep">|</span>
                      <time dateTime="2025-12-19T11:00:43+00:00">19/12/2025</time>
                    </div>
                  </header>

                  <figure className="charity-thumb">
                    <Link to="/CharityDetails" aria-hidden="true" tabIndex={-1}>
                      <img src="https://www.tabilga.kg/wp-content/uploads/2025/12/2-1170x650.png" alt="" width="1170" height="650" loading="lazy" />
                    </Link>
                  </figure>

                  <p className="charity-excerpt">Уважаемые посетители сайта tabilga.kg! Ильгиз Юлдашев сейчас борется с раком крови, и этим постом мы продолжаем делиться новостями о сборе! Посмотрите видеообращение семьи Ильгиза: Диагноз и текущая ситуация Мальчик Ильгиз в возрасте 8 лет столкнулся с острым миелоидным лейкозом — тяжелым онкологическим заболеванием крови. Единственный шанс спасти жизнь ребенка —...</p>

                  <footer className="charity-post-footer">
                    <Link to="/CharityDetails" className="charity-more">Подробнее</Link>
                  </footer>
                </article>

                <article className="charity-post">
                  <header>
                    <h3 className="charity-post-title">
                      <Link to="/CharityDetails">🚀 Не дайте мечте угаснуть: Ильгиз ждет нашей помощи! 💖</Link>
                    </h3>
                    <div className="charity-meta">
                      <Link to="#">Store Manager2</Link>
                      <span className="charity-meta-sep">|</span>
                      <time dateTime="2025-12-11T06:15:26+00:00">11/12/2025</time>
                    </div>
                  </header>

                  <figure className="charity-thumb">
                    <Link to="/CharityDetails" aria-hidden="true" tabIndex={-1}>
                      <img src="https://www.tabilga.kg/wp-content/uploads/2025/12/2-1170x650.png" alt="" width="1170" height="650" loading="lazy" />
                    </Link>
                  </figure>

                  <p className="charity-excerpt">Уважаемые посетители ‼️ Посмотрите ролик об Ильгизе — этот мальчик борется с острым миелоидным лейкозом каждый день. 💖 Урматтуу коноктор ‼️ Илгиз жөнүндөгү видеону көрүңүз — бул бала курч миелоиддик лейкоз менен күн сайын күрөшүп жатат. 💖</p>

                  <footer className="charity-post-footer">
                    <Link to="/CharityDetails" className="charity-more">Подробнее</Link>
                  </footer>
                </article>

                <article className="charity-post">
                  <header>
                    <h3 className="charity-post-title">
                      <Link to="/CharityDetails">‼️ Илгиз Юлдашев үчүн шашылыш каражат чогултуу</Link>
                    </h3>
                    <div className="charity-meta">
                      <Link to="#">Store Manager2</Link>
                      <span className="charity-meta-sep">|</span>
                      <time dateTime="2025-12-03T06:15:58+00:00">03/12/2025</time>
                    </div>
                  </header>

                  <figure className="charity-thumb">
                    <Link to="/CharityDetails" aria-hidden="true" tabIndex={-1}>
                      <img src="https://www.tabilga.kg/wp-content/uploads/2025/12/Срочный-сбор-для-Ильгиза-‼️Дорогие-друзья-нам-очень-нужна-ваша-помощьУ-Ильгиза-Юлдашева-8-лет-1-1080x650.jpg" alt="" width="1170" height="650" loading="lazy" />
                    </Link>
                  </figure>

                  <p className="charity-excerpt">💔 Биз сизден өмүрү кылдын учунда турган 8 жаштагы Илгиз Юлдашевдин тарыхына көңүл бурууңузду суранабыз. 💔 Мы просим вас обратить внимание на историю 8-летнего Ильгиза Юлдашева, чья жизнь висит на волоске.</p>

                  <footer className="charity-post-footer">
                    <Link to="/CharityDetails" className="charity-more">Подробнее</Link>
                  </footer>
                </article>

                <article className="charity-post">
                  <header>
                    <h3 className="charity-post-title">
                      <Link to="/CharityDetails">⏳ Счёт идёт на недели: Помогите спасти маленького Ильгиза!</Link>
                    </h3>
                    <div className="charity-meta">
                      <Link to="#">Store Manager2</Link>
                      <span className="charity-meta-sep">|</span>
                      <time dateTime="2025-01-14T05:00:27+00:00">14/01/2025</time>
                    </div>
                  </header>

                  <figure className="charity-thumb">
                    <Link to="/CharityDetails" aria-hidden="true" tabIndex={-1}>
                      <img src="https://www.tabilga.kg/wp-content/uploads/2025/12/2-1170x650.png" alt="" width="1170" height="650" loading="lazy" />
                    </Link>
                  </figure>

                  <p className="charity-excerpt">Отважный Ильгиз Юлдашев прямо сейчас сражается с раком крови. Осталось немного времени, чтобы помочь! Медицинский прогноз При данном типе рака крови стандартная химиотерапия не дает результата. Критический срок - 3–4 месяца, в течение которых необходимо провести трансплантацию костного мозга. Это страшный таймер, который тикает в голове у его мамы Ырыс...</p>

                  <footer className="charity-post-footer">
                    <Link to="/CharityDetails" className="charity-more">Подробнее</Link>
                  </footer>
                </article>

                <article className="charity-post">
                  <header>
                    <h3 className="charity-post-title">
                      <Link to="/CharityDetails">Илгиз күн сайын жашоо үчүн күрөшөт</Link>
                    </h3>
                    <div className="charity-meta">
                      <Link to="#">Store Manager2</Link>
                      <span className="charity-meta-sep">|</span>
                      <time dateTime="2025-01-10T03:00:13+00:00">10/01/2025</time>
                    </div>
                  </header>

                  <figure className="charity-thumb">
                    <Link to="/CharityDetails" aria-hidden="true" tabIndex={-1}>
                      <img src="https://www.tabilga.kg/wp-content/uploads/2025/12/2-1170x650.png" alt="" width="1170" height="650" loading="lazy" />
                    </Link>
                  </figure>

                  <p className="charity-excerpt">✨ Урматтуу tabilga.kg сайтынын коноктору! Илгиз балага сөөк мээсин көчүрүп отургузуу операциясына акча чогултуу уланууда. Бизге кереметтин азыр эле болуп жатканын көрсөтүү маанилүү. 🩺 Врачтар айтат - МҮМКҮНЧҮЛҮК БАР! Бирок ал үчүн чет өлкөдө кымбат турган операция керек. Кечигүүнүн ар бир мүнөтү Илгиздин келечегине турат. Адамдарга таянган чогуу жыйноо Чогуу...</p>

                  <footer className="charity-post-footer">
                    <Link to="/CharityDetails" className="charity-more">Подробнее</Link>
                  </footer>
                </article>

              </div>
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
                  <li className="is-current"><Link to="/Charity" aria-current="page">Благотворительность</Link></li>
                  <li><Link to="#">Лотерея</Link></li>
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

export default Charity;
