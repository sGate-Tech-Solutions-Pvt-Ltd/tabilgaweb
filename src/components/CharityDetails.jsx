import { Link } from "react-router";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";

const galleryImages = [
  {
    src: "https://www.tabilga.kg/wp-content/uploads/2025/12/Срочный-сбор-для-Ильгиза-‼️Дорогие-друзья-нам-очень-нужна-ваша-помощьУ-Ильгиза-Юлдашева-8-лет-3-240x300.jpg",
    alt: "Срочный сбор для Ильгиза",
  },
  { src: "https://www.tabilga.kg/wp-content/uploads/2026/03/1-225x300.jpg", alt: "Ильгиз" },
  {
    src: "https://www.tabilga.kg/wp-content/uploads/2025/12/Срочный-сбор-для-Ильгиза-‼️Дорогие-друзья-нам-очень-нужна-ваша-помощьУ-Ильгиза-Юлдашева-8-лет-3-240x300.jpg",
    alt: "Срочный сбор для Ильгиза",
  },
  { src: "https://www.tabilga.kg/wp-content/uploads/2026/03/1-225x300.jpg", alt: "Ильгиз" },
];

function GalleryArrow({ className, onClick, direction }) {
  const isNext = direction === "next";
  return (
    <button
      type="button"
      className={`charitydetilsa-arrow ${isNext ? "is-next" : "is-prev"} ${className?.includes("slick-disabled") ? "is-disabled" : ""}`}
      onClick={onClick}
      aria-label={isNext ? "Next slide" : "Previous slide"}
    >
      <i className={isNext ? "fas fa-chevron-right" : "fas fa-chevron-left"} aria-hidden="true"></i>
    </button>
  );
}

const gallerySettings = {
  slidesToShow: 3,
  slidesToScroll: 1,
  infinite: true,
  autoplay: true,
  autoplaySpeed: 5000,
  speed: 500,
  pauseOnHover: true,
  dots: true,
  dotsClass: "charitydetilsa-dots",
  prevArrow: <GalleryArrow direction="prev" />,
  nextArrow: <GalleryArrow direction="next" />,
  responsive: [{ breakpoint: 640, settings: { slidesToShow: 2 } }],
};


function CharityDetails() {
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
        
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-[30px] gap-y-10">
            <main className="lg:col-span-8">
              <article className="charitydetilsa-post">
                <header className="charitydetilsa-header">
                  <h1 className="charitydetilsa-title">💖Срочный сбор: Ильгизу (8 лет) требуется трансплантация костного мозга</h1>
                  <div className="charitydetilsa-meta">
                    <Link to="#">Store Manager2</Link>
                    <span className="charitydetilsa-meta-sep">|</span>
                    <time dateTime="2025-12-19T11:00:43+00:00">19/12/2025</time>
                  </div>
                </header>

                <div className="charitydetilsa-content grid grid-cols-1 gap-5">
                  <h3 className="charitydetilsa-lead">
                    Уважаемые посетители сайта tabilga.kg! Ильгиз Юлдашев сейчас борется с раком крови, и этим постом мы продолжаем делиться новостями о сборе! Посмотрите видеообращение семьи Ильгиза:
                  </h3>

                  <div className="charitydetilsa-video">
                    <iframe
                      src="https://www.youtube.com/embed/n7MyRZVLcrw?rel=0"
                      title="youtube Видеоплеер"
                      allowFullScreen
                    ></iframe>
                  </div>

                  <h2 className="charitydetilsa-heading">Диагноз и текущая ситуация</h2>
                  <div className="charitydetilsa-text">
                    <p>Мальчик Ильгиз в возрасте 8 лет столкнулся с острым миелоидным лейкозом — тяжелым онкологическим заболеванием крови. Единственный шанс спасти жизнь ребенка — срочная трансплантация костного мозга и последующая терапия. В декабре 2025 года был объявлен сбор средств на лечение в Турции.</p>
                  </div>

                  <h2 className="charitydetilsa-heading">11 000 000 сомов - стоимость операции</h2>
                  <div className="charitydetilsa-text">
                    <p>Общая сумма, необходимая для лечения, составляет 11 000 000 сомов (≈ $125 000). Для одной семьи это неподъемная сумма.</p>
                  </div>

                  <h2 className="charitydetilsa-heading">Важность микроплатежей в рамках масштабного сбора</h2>
                  <div className="charitydetilsa-text">
                    <p>11 миллионов сомов звучат как что-то недосягаемое: бюджет компании или стоимость недвижимости. Однако при объединении усилий эта сумма становится реальной. Если в сборе примут участие 50 000 человек, вклад каждого составит всего 220 сомов — сумма, сопоставимая с повседневными расходами на обед, кофе или такси.</p>
                    <p>В масштабе одного человека это немного. В масштабе жизни ребенка — решающе.</p>
                  </div>

                  <h2 className="charitydetilsa-heading">Почему важен вклад каждого</h2>
                  <div className="charitydetilsa-text">
                    <p>Для спасения Ильгиза не нужен один крупный донор. Нужны тысячи людей, готовых помочь посильно — именно так закрываются срочные медицинские сборы.</p>
                    <ul>
                      <li>Если каждый решит, что его вклад слишком мал, сбор остановится.</li>
                      <li>Если каждый сделает шаг — лечение станет возможным уже сейчас.</li>
                    </ul>
                  </div>

                  <h2 className="charitydetilsa-heading is-dark">👇 Ваше пожертвование совершит чудо здесь:</h2>
                  <div className="charitydetilsa-text charitydetilsa-donate">
                    <p>📲 MBANK / OPTIMA / O!Деньги: 0700 288 309 (мама Ырыс. Ю.)</p>
                    <p>СБЕР: 7 993 343 3683 (Алишер Ю. (дядя Ильгиза)</p>
                    <p className="is-gap">💳 Банковская карта:</p>
                    <p>MBANK 4177 4901 7900 6988 (мама Ырыс. Ю.)</p>
                    <p>OPTIMA 4169 5853 5422 7760 (мама Ырыс. Ю.)</p>
                    <p>СБЕР 2202 2082 4906 3166 (Алишер Ю. (дядя Ильгиза)</p>
                    <p className="is-gap">📞 <b>Контакты для связи (мама): 0700 288 309</b></p>
                    <p className="is-gap">🤲 <b>Мы благодарим каждого, кто проявляет милосердие и доброту. Пусть Аллах вознаградит вас за вашу помощь!</b></p>
                  </div>

                  <div className="charitydetilsa-gallery">
                    <Slider {...gallerySettings}>
                      {galleryImages.map((image, index) => (
                        <figure key={index} className="charitydetilsa-slide">
                          <img src={image.src} alt={image.alt} loading="lazy" />
                        </figure>
                      ))}
                    </Slider>
                  </div>

                  <hr className="charitydetilsa-divider" />

                  <h2 className="charitydetilsa-heading">Урматтуу tabilga.kg сайтынын коноктору! Илгиз Юлдашев азыр кан рагы менен күрөшүп жатат, жана бул пост менен биз чогуу жыйноо жөнүндө жаңылыктарды улантабыз! Илгиздин үй-бүлөсүнүн видео кайрылуусун көрүңүз:</h2>

                  <div className="charitydetilsa-video">
                    <iframe
                      src="https://www.youtube.com/embed/n7MyRZVLcrw?rel=0"
                      title="youtube Видеоплеер"
                      allowFullScreen
                    ></iframe>
                  </div>

                  <h2 className="charitydetilsa-heading">Диагноз жана учурдагы абал</h2>
                  <div className="charitydetilsa-text">
                    <p>8 жаштагы Илгиз курч миелоиддик лейкоз менен беттешти — кандын оор онкологиялык оорусу. Баланын жашоосун сактоонун жалгыз мүмкүнчүлүгү — шашылыш сөөк мээсин трансплантациялоо жана андан кийинки терапия. 2025-жылдын декабрында Түркиядагы дарылоого акча чогултуу жарыяланды.</p>
                  </div>

                  <h2 className="charitydetilsa-heading">11 000 000 сом - операциянын наркы</h2>
                  <div className="charitydetilsa-text">
                    <p>Дарылоого керектүү жалпы сумма 11 000 000 сомду (≈ $125 000) түзөт. Бир үй-бүлө үчүн бул көтөрүлгүс сумма.</p>
                  </div>

                  <h2 className="charitydetilsa-heading">Ири масштабдагы чогуу жыйноодо майда төлөмдөрдүн мааниси</h2>
                  <div className="charitydetilsa-text">
                    <p>11 миллион сом жеткиликсиз нерсе сыяктуу угулат: компаниянын бюджети же кыймылсыз мүлктүн наркы. Бирок күч-аракеттерди бириктиргенде бул сумма реалдуу болот. Эгер чогуу жыйноого 50 000 адам катышса, ар биринин салымы бары болуп 220 сом болот — бул күнүмдүк чыгымдарга салыштырмалуу сумма: түшкү тамак, кофе же такси.</p>
                    <p>Бир адамдын масштабында бул аз. Баланын жашоосунун масштабында — чечүүчү.</p>
                  </div>

                  <h2 className="charitydetilsa-heading">Ар биринин салымы эмне үчүн маанилүү</h2>
                  <div className="charitydetilsa-text">
                    <p>Илгизди сактоо үчүн бир ири донор керек эмес. Керек болгону – өзүнүн күчү жеткиче жардам берүүгө даяр миңдеген адамдар — так ушинтип шашылыш медициналык чогуу жыйноолор жабылат.</p>
                    <p>Эгер ар ким өзүнүн салымы өтө кичине деп чечсе, чогуу жыйноо токтойт. Эгер ар ким кадам жасаса — дарылоо азыр эле мүмкүн болот.</p>
                  </div>

                  <h2 className="charitydetilsa-heading is-dark">👇 Силердин кайрымдуулугуңар бул жерде кереметти жаратат:</h2>
                  <div className="charitydetilsa-text">
                    <p>💚 Мбанк: 📞 0700 288 309 💳 4177 4901 7900 6988 👤 Ырыс Ю. (апасы)</p>
                    <p>💚 Оптима: 📞 0700 288 309 💳 4169 5853 5422 7760 👤 Yrys Uldasheva (апасы)</p>
                    <p>💚 СберБанк: 🇷🇺 📞 +7 993 343 3683 💳 2202 2082 4906 3166 👤 Алишер Ю. (Илгиздин агасы)</p>
                    <p>💚 O!Банк: 📞 0700 288 309 👤 Ырыс Ю. (апасы)</p>
                    <p><strong>❓ Чогуу жыйноо боюнча суроолор калдыбы? Бул номерге чалыңыз: 0700 288 309</strong></p>
                  </div>

                  <div className="charitydetilsa-gallery">
                    <Slider {...gallerySettings}>
                      {galleryImages.map((image, index) => (
                        <figure key={index} className="charitydetilsa-slide">
                          <img src={image.src} alt={image.alt} loading="lazy" />
                        </figure>
                      ))}
                    </Slider>
                  </div>
                </div>

                <footer className="charitydetilsa-footer">
                  Теги:
                  <Link to="#" className="charitydetilsa-tag">Благотворительность</Link>
                  <Link to="#" className="charitydetilsa-tag">Делай добро</Link>
                </footer>
              </article>

              <div className="charitydetilsa-author">
                <h4 className="charitydetilsa-author-name">
                  <Link to="#">Store Manager2</Link>
                </h4>
              </div>

              <nav className="charitydetilsa-nav grid grid-cols-1 sm:grid-cols-2 gap-[30px]" aria-label="Записи">
                <Link to="/CharityDetails" className="charitydetilsa-nav-link is-prev" rel="prev">
                  <i className="fas fa-chevron-left" aria-hidden="true"></i>
                  <span className="charitydetilsa-nav-text">Предыдущая</span>
                  <span className="charitydetilsa-nav-title">🚀 Не дайте мечте угаснуть: Ильгиз ждет нашей помощи! 💖</span>
                </Link>
                <Link to="/CharityDetails" className="charitydetilsa-nav-link is-next" rel="next">
                  <i className="fas fa-chevron-right" aria-hidden="true"></i>
                  <span className="charitydetilsa-nav-text">Следующий</span>
                  <span className="charitydetilsa-nav-title">🔥 Лотерея в самом разгаре — успейте принять участие!</span>
                </Link>
              </nav>

              <section className="charitydetilsa-related">
                <h4 className="charitydetilsa-related-heading">Related Posts</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-[30px] gap-y-[13px]">
                  <div className="charitydetilsa-related-item grid grid-cols-[120px_1fr] gap-x-5">
                    <Link to="/CharityDetails" className="charitydetilsa-related-thumb" aria-hidden="true" tabIndex={-1}>
                      <img src="https://www.tabilga.kg/wp-content/uploads/2025/12/2-150x85.png" alt="" width="150" height="85" loading="lazy" />
                    </Link>
                    <div>
                      <time className="charitydetilsa-related-date" dateTime="2026-01-17T10:26:36+00:00">17/01/2026</time>
                      <h6 className="charitydetilsa-related-title"><Link to="/CharityDetails">🛡️ Кичинекей Илгизге биздин коргообуз керек!</Link></h6>
                    </div>
                  </div>
                  <div className="charitydetilsa-related-item grid grid-cols-[120px_1fr] gap-x-5">
                    <Link to="/CharityDetails" className="charitydetilsa-related-thumb" aria-hidden="true" tabIndex={-1}>
                      <img src="https://www.tabilga.kg/wp-content/uploads/2025/12/003-150x85.jpg" alt="" width="150" height="85" loading="lazy" />
                    </Link>
                    <div>
                      <time className="charitydetilsa-related-date" dateTime="2025-12-30T05:33:30+00:00">30/12/2025</time>
                      <h6 className="charitydetilsa-related-title"><Link to="/CharityDetails">Один рывок отделяет Ильгиза от жизни! Мы прошли полпути</Link></h6>
                    </div>
                  </div>
                  <div className="charitydetilsa-related-item grid grid-cols-[120px_1fr] gap-x-5">
                    <Link to="/CharityDetails" className="charitydetilsa-related-thumb" aria-hidden="true" tabIndex={-1}>
                      <img src="https://www.tabilga.kg/wp-content/uploads/2025/12/2-150x85.png" alt="" width="150" height="85" loading="lazy" />
                    </Link>
                    <div>
                      <time className="charitydetilsa-related-date" dateTime="2025-12-28T01:00:15+00:00">28/12/2025</time>
                      <h6 className="charitydetilsa-related-title"><Link to="/CharityDetails">Срочный сбор: мама Ильгиза Юлдашева просит помочь спасти жизнь сына</Link></h6>
                    </div>
                  </div>
                  <div className="charitydetilsa-related-item grid grid-cols-[120px_1fr] gap-x-5">
                    <Link to="/CharityDetails" className="charitydetilsa-related-thumb" aria-hidden="true" tabIndex={-1}>
                      <img src="https://www.tabilga.kg/wp-content/uploads/2025/12/2-150x85.png" alt="" width="150" height="85" loading="lazy" />
                    </Link>
                    <div>
                      <time className="charitydetilsa-related-date" dateTime="2025-12-22T02:00:09+00:00">22/12/2025</time>
                      <h6 className="charitydetilsa-related-title"><Link to="/CharityDetails">Шашылыш чогуу жыйноо: Илгизге (8 жаш) операция керек</Link></h6>
                    </div>
                  </div>
                </div>
              </section>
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

export default CharityDetails;
