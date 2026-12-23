import { Link } from "react-router";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";

function DostavkaArrow({ className, onClick, direction }) {
  const isNext = direction === "next";
  const disabled = className?.includes("slick-disabled");
  return (
    <button
      type="button"
      className={`dostavka-arrow ${isNext ? "is-next" : "is-prev"}${disabled ? " is-disabled" : ""}`}
      onClick={onClick}
      disabled={disabled}
      aria-label={isNext ? "Next slide" : "Previous slide"}
    >
      <i className={isNext ? "fas fa-chevron-right" : "fas fa-chevron-left"} aria-hidden="true"></i>
    </button>
  );
}

const sliderSettings = {
  slidesToShow: 3,
  slidesToScroll: 1,
  infinite: false,
  autoplay: true,
  autoplaySpeed: 5000,
  speed: 500,
  pauseOnHover: true,
  dots: true,
  dotsClass: "dostavka-dots",
  prevArrow: <DostavkaArrow direction="prev" />,
  nextArrow: <DostavkaArrow direction="next" />,
  responsive: [
    { breakpoint: 768, settings: { slidesToShow: 2 } },
    { breakpoint: 480, settings: { slidesToShow: 1 } },
  ],
};

const img = (name) => `https://www.tabilga.kg/wp-content/uploads/2023/12/${name}-150x150.jpg`;

function Dostavka() {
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
                <Link to="/Dostavka" title="Доставка" aria-current="page">Доставка</Link>
                <span className="ProductDetail-pagecrumbs-separator">»</span>
              </li>
            </ol>
          </nav>
        </div>
      </section>

      <section className="dostavka">
        <div className="w-full lg:w-[790px] m-auto px-[15px]">
          <div className="dostavka-content grid grid-cols-1 gap-5">
            {/* ===== Kyrgyz ===== */}
            <h1 className="pagetitle">ЖЕТКИРҮҮ</h1>
            <div className="dostavka-text">
              <p>Биз жөнөтө алабыз 📦, Табылга соода комплексинен сатып алынган товарларды Бишкек 🏙️ шаары боюнча такси менен 🚕, ал эми Кыргызстан 🇰🇬 боюнча жеткирип берүү кызматы менен 🚚 же болбосо айдоочу-курьер аркылуу 🧑🏾!</p>
            </div>

            <h3 className="dostavka-heading">Бишкек шаары жана Чүй облусу боюнча жеткирүү</h3>
            <div className="dostavka-slider">
              <Slider {...sliderSettings}>
                <figure className="dostavka-slide">
                  <img src={img("IMG_0425")} alt="Жеткирүү жүк ташуучу унаа менен" loading="lazy" />
                  <figcaption>Жеткирүү жүк ташуучу унаа менен</figcaption>
                </figure>
                <figure className="dostavka-slide">
                  <img src={img("IMG_0430")} alt="Товар жеткенге чейин айдоочунун милдеттүү телефон чалуусу" loading="lazy" />
                  <figcaption>Товар жеткенге чейин айдоочунун милдеттүү телефон чалуусу</figcaption>
                </figure>
                <figure className="dostavka-slide">
                  <img src={img("IMG_0423")} alt="Жеткирүү кардар көрсөткөн дарекке чейин" loading="lazy" />
                  <figcaption>Жеткирүү кардар көрсөткөн дарекке чейин</figcaption>
                </figure>
                <figure className="dostavka-slide">
                  <img src={img("IMG_0426")} alt="Жеткирүү батириңиздин же үйүңүздүн алдына чейин" loading="lazy" />
                  <figcaption>Жеткирүү батириңиздин же үйүңүздүн алдына чейин</figcaption>
                </figure>
                <figure className="dostavka-slide">
                  <img src={img("IMG_0422")} alt="Буюмду кутудан чыгаруу жана демонстрациалоо кенен көрсөтүү" loading="lazy" />
                  <figcaption>Буюмду кутудан чыгаруу жана демонстрациалоо кенен көрсөтүү</figcaption>
                </figure>
              </Slider>
            </div>

            <div className="dostavka-text">
              <p>Бишкек шаары боюнча. Акысыз жеткирүү буйрутма берүү мүмкүнчүлүгү төмөнкүлөргө тиешелүү: өлчөмдүү муздаткычтар,тоңдургучтар, кир жуугуч машиналар, жумшак эмерек жана шкаф эмеректер. Айрым буюмдар, мисалы, кондиционерлер, эгер орнотоо шарты менен болсо, жеткирүү акысыз.</p>
            </div>
            <div className="dostavka-text">
              <p>Чүй облусу боюнча. Бишкек шаарынын чек арасынан жеткирүү дарегине чейин километр боюнча эсептелинет. Мындай жеткирүүнүн кошумча баасы айдоочу менен чечилет. Буюмду жөнөтүүнүн болжолдуу наркы таблицада келтирилген:</p>
            </div>

            <div className="dostavka-table-wrap">
              <table className="dostavka-table">
                <thead>
                  <tr>
                    <th scope="col">Кайда</th>
                    <th scope="col">Баасы</th>
                    <th scope="col">Жумуш күндөрүндөгү мөөнөттөр</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Бишкек шаары</td>
                    <td>Шаардын чектери акысыз</td>
                    <td>Эгерде товар бар болсо,жеткирүү сатып алынган күнү болот. 18:00-22:00 чейин</td>
                  </tr>
                  <tr>
                    <td>Чүй облусу</td>
                    <td>35-40 сом бир километр үчүн</td>
                    <td>Эгерде товар бар болсо,жеткирүү сатып алынган күнү болот. 18:00-22:00 чейин дүйшөмбүдөн ишембиге чейин</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="dostavka-text">
              <p>Ошондой эле биз чакан шаймандарды, эмеректерди жана башка буюм (товарларды) такси чакырып жөнөтө алабыз. Биздин менеджерлер өздөрү такси чакырып. Сиз көрсөткөн дарекке жеткирүүнү уюштуруп беришет жана Сиз таксист менен өзүңүз эсептешесиз.</p>
            </div>
            <div className="dostavka-text dostavka-note">
              <p>
                *Баалар жана убакыт 2024-жылдын биринчи жарымына чейин тиешелүү.<br />
                *Буюмду кылдаттык менен жеткирүү сатуучунун кепилдиги.<br />
                *Учурда саат 17-00 га чейин берилген буйрутмалар кийинки күнү жеткирилиши мүмкүн.<br />
                *Жүк лифти жок болсо, биринчи кабаттан көтөрүү-100 сом түзөт. Эгерде жүк ташуучу же көтөрүүчү ылайыктуу лифт болсо, анда бекер. Өзгөчө чоң өлчөмдөгү буюмдардар тышкары, мисалы муздаткыч side by side, аларды көтөрүү үчүн ар биринчи кабатка 400 сом төлөнөт.
              </p>
            </div>

            <h3 className="dostavka-heading">Кыргызстан боюнча жеткирүү</h3>
            <div className="dostavka-slider">
              <Slider {...sliderSettings}>
                <figure className="dostavka-slide">
                  <img src={img("IMG_0429-1")} alt="Табылга соода комплексинин менеджерлеринин буюмду кошумча таңгактоо" loading="lazy" />
                  <figcaption>Табылга соода комплексинин менеджерлеринин буюмду кошумча таңгактоо</figcaption>
                </figure>
                <figure className="dostavka-slide">
                  <img src={img("IMG_0425-3")} alt="Биздин жеткирүү автобазага чейин. Автоунааны көрсөтүп жана айдоочунун телефонун жиберебиз" loading="lazy" />
                  <figcaption>Биздин жеткирүү автобазага чейин. Автоунааны көрсөтүп жана айдоочунун телефонун жиберебиз</figcaption>
                </figure>
                <figure className="dostavka-slide">
                  <img src={img("IMG_0427-1")} alt="Товарды автоунаада экенин WhatsApp видеочалуу аркылуу көрсөтүп жиберебиз" loading="lazy" />
                  <figcaption>Товарды автоунаада экенин WhatsApp видеочалуу аркылуу көрсөтүп жиберебиз</figcaption>
                </figure>
                <figure className="dostavka-slide">
                  <img src={img("IMG_0430-3")} alt="Товар жэттэр менен алдында айдоочу милдеттүү телефон чалат" loading="lazy" />
                  <figcaption>Товар жэттэр менен алдында айдоочу милдеттүү телефон чалат</figcaption>
                </figure>
                <figure className="dostavka-slide">
                  <img src={img("IMG_0423-2")} alt="Жеткирүү дарбазаңыз же үйүңүздүн алдына чейин дареги боюнча жеткирилет" loading="lazy" />
                  <figcaption>Жеткирүү дарбазаңыз же үйүңүздүн алдына чейин дареги боюнча жеткирилет</figcaption>
                </figure>
                <figure className="dostavka-slide">
                  <img src={img("IMG_0426-3")} alt="Айдоочу сатып алуучуга товарды кутудан чыгарбай өткөрүп берет" loading="lazy" />
                  <figcaption>Айдоочу сатып алуучуга товарды кутудан чыгарбай өткөрүп берет</figcaption>
                </figure>
              </Slider>
            </div>

            <div className="dostavka-text">
              <p>Аймактар боюнча жеткирүү чыгымдарын жана убактысын эсептөө биздин менеджерлер тарабынан эсептелет,ар бир кардар үчүн өзүнчө,буюмдун өлчөмүн жана салмагын эске алуу менен. Кыргызстан ичинде каалаган жерге жеткирүү үчүн биз эң аз кыска мөөнөттөрдү жана акысы пайдалуу жеткирүүнү сунуштайбыз.</p>
            </div>

            <div className="dostavka-table-wrap">
              <table className="dostavka-table">
                <thead>
                  <tr>
                    <th scope="col">Кайда</th>
                    <th scope="col">Баасы</th>
                    <th scope="col">Жумуш күндөрүндөгү мөөнөттөр</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Талас шаары</td>
                    <td>Техника: 2000 сомдон жогору<br />Эмерек: 4000 сомдон жогорe</td>
                    <td>3-5 күн</td>
                  </tr>
                  <tr>
                    <td>Чолпон-Ата жана Каракол шаарына</td>
                    <td>Техника: 1000 сомдон жогору<br />Эмерек: 3000 сомдон жогору</td>
                    <td>3-5 күн</td>
                  </tr>
                  <tr>
                    <td>Нарын жана Ат-Баши шаарына</td>
                    <td>Техника: 1000 сомдон жогору<br />Эмерек: 3000 сомдон жогору</td>
                    <td>3-5 күн</td>
                  </tr>
                  <tr>
                    <td>Токтогулга</td>
                    <td>Техника: 2000 сомдон жогору<br />Эмерек: 4000 сомдон жогору</td>
                    <td>3-5 кун</td>
                  </tr>
                  <tr>
                    <td>Ош шаарына</td>
                    <td>Техника: 2000 сомдон жогору<br />Эмерек: 4000 сомдон жогору</td>
                    <td>4-5 күн</td>
                  </tr>
                  <tr>
                    <td>Джалал-Абад жана Баткен</td>
                    <td>Техника: 2500 сомдон жогору<br />Эмерек: 5500 сомдон жогору</td>
                    <td>6-7 күн</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="dostavka-text">
              <p>Так баасын жана мөөнөтүн биздин менеджер сатып алынгандан кийин билдирет. Товарды жөнөтүүнүн болжолдуу наркы таблицада көрсөтүлгөн.</p>
            </div>
            <div className="dostavka-text dostavka-note">
              <p>
                *Баалар жана мөөнөттөр 2024-жылдын биринчи жарымына чейин тиешелүү.<br />
                *Сатуучунун жеткирүү кепилдиги автобазага чейин гана жарактуу.<br />
                *Кошумча таңгак акы 500 сомдон башталат жана таңгактоочу материал гана үчүн.<br />
                *Убакыт жана наркы жылдын мезгилин,аба ырайына,жолдор абалына жана ашуулардын жеткиликтүүлүгөнө жараша өзгөрүшү мүмкүн.
              </p>
            </div>

            <h3 className="dostavka-heading">Алып кетүү</h3>
            <div className="dostavka-text">
              <p>Сиз Табылга соода комплексине келип, буйрутмаңызды жеке өзүңүз накталай же болбосо биздин менеджер аркылуу онлайн (акча которуу) жолдору менен сатып алсаңыз болот. Товар даяр болгондо биздин менеджерлер телефон аркылуу Сизге билдирет. Буйрутма менен бирге Сиз товардык чек жана ККМ чекти алаласыз.</p>
            </div>

            {/* ===== Russian ===== */}
            <h1 className="dostavka-title">ДОСТАВКА</h1>
            <div className="dostavka-text">
              <p>Мы можем отправить товар 📦, купленный в торговом комплексе «Табылга», по городу Бишкек 🏙️ на такси 🚕 и по Кыргызстану 🇰🇬 через службу доставки 🚚 или водителя-курьера 🧑🏾!</p>
            </div>

            <h3 className="dostavka-heading">Доставка по Бишкеку и Чуйской области</h3>
            <div className="dostavka-slider">
              <Slider {...sliderSettings}>
                <figure className="dostavka-slide">
                  <img src={img("IMG_0425-1")} alt="Доставка товара на грузовом автомобиле" loading="lazy" />
                  <figcaption>Доставка товара на грузовом автомобиле</figcaption>
                </figure>
                <figure className="dostavka-slide">
                  <img src={img("IMG_0430-1")} alt="Транспортировка до указанного Вами места" loading="lazy" />
                  <figcaption>Транспортировка до указанного Вами места</figcaption>
                </figure>
                <figure className="dostavka-slide">
                  <img src={img("IMG_0423-1")} alt="Транспортировка до ворот частного дома или подъезда согласно адреса" loading="lazy" />
                  <figcaption>Транспортировка до ворот частного дома или подъезда согласно адреса</figcaption>
                </figure>
                <figure className="dostavka-slide">
                  <img src={img("IMG_0426-1")} alt="Доставка товара до квартиры или дома" loading="lazy" />
                  <figcaption>Доставка товара до квартиры или дома</figcaption>
                </figure>
                <figure className="dostavka-slide">
                  <img src={img("IMG_0422-1")} alt="Распаковка и демонстрация товара" loading="lazy" />
                  <figcaption>Распаковка и демонстрация товара</figcaption>
                </figure>
              </Slider>
            </div>

            <div className="dostavka-text">
              <p>По городу Бишкек. Возможность заказать бесплатную доставку распространяется на габаритные холодильники, морозильники, стиральные машины, мягкую мебель и корпусную мебель. На некоторые товары, такие как кондиционеры, бесплатная доставка действует при условии установки.</p>
            </div>
            <div className="dostavka-text">
              <p>По Чуйской области. Доставка считается по километражу от границ города Бишкек до места назначения. Цена такой доставки уточняется дополнительно вместе с водителем. Приблизительная стоимость отправки товара указана в таблице:</p>
            </div>

            <div className="dostavka-table-wrap">
              <table className="dostavka-table">
                <thead>
                  <tr>
                    <th scope="col">Куда</th>
                    <th scope="col">Цена</th>
                    <th scope="col">Сроки в рабочих днях</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>город Бишкек</td>
                    <td>Бесплатно в границах города</td>
                    <td>При наличии товара доставка будет в день покупки, с 18:00 до 22:00 с понедельника по субботу</td>
                  </tr>
                  <tr>
                    <td>Чүйская область</td>
                    <td>35-40 сом за 1 километр</td>
                    <td>При наличии товара доставка будет в день покупки, с 18:00 до 22:00 с понедельника по субботу</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="dostavka-text">
              <p>Мы также можем отправить малогабаритную технику, мебель и другие товары, вызвав такси. Наши менеджеры сами вызовут такси и оформят доставку до указанного вами адреса, а Вы рассчитаетесь с таксистом самостоятельно.</p>
            </div>
            <div className="dostavka-text dostavka-note">
              <p>
                *Цены и сроки актуальны на первую половину 2024 года.<br />
                *Гарантия продавца на бережную доставку товара.<br />
                *Заказы, оформленные до 17:00 текущего дня, могут быть доставлены на следующий день.<br />
                *Подъем с первого этажа по 100 сом, если нет грузового лифта. Если есть грузовой или подходящий для подъема лифт, то бесплатно (за исключением особо крупногабаритных товаров, таких как холодильники side-by-side, за их подъем оплата 400 сом за этаж).
              </p>
            </div>

            <h3 className="dostavka-heading">Доставка по Кыргызстану</h3>
            <div className="dostavka-slider">
              <Slider {...sliderSettings}>
                <figure className="dostavka-slide">
                  <img src={img("IMG_0429")} alt="Дополнительная упаковка товара менеджерами ТК «Табылга»" loading="lazy" />
                  <figcaption>Дополнительная упаковка товара менеджерами ТК «Табылга»</figcaption>
                </figure>
                <figure className="dostavka-slide">
                  <img src={img("IMG_0425-2")} alt="Наша доставка до автобазы. Показываем машину и телефон водителя" loading="lazy" />
                  <figcaption>Наша доставка до автобазы. Показываем машину и телефон водителя</figcaption>
                </figure>
                <figure className="dostavka-slide">
                  <img src={img("IMG_0427")} alt="Показываем товар в машине через видеовызов по Whatsapp перед отправкой" loading="lazy" />
                  <figcaption>Показываем товар в машине через видеовызов по Whatsapp перед отправкой</figcaption>
                </figure>
                <figure className="dostavka-slide">
                  <img src={img("IMG_0430-2")} alt="Обязательный звонок водителя незадолго до доставки товара" loading="lazy" />
                  <figcaption>Обязательный звонок водителя незадолго до доставки товара</figcaption>
                </figure>
                <figure className="dostavka-slide">
                  <img src={img("IMG_0423-1")} alt="Транспортировка до ворот частного дома или подъезда согласно адреса" loading="lazy" />
                  <figcaption>Транспортировка до ворот частного дома или подъезда согласно адреса</figcaption>
                </figure>
                <figure className="dostavka-slide">
                  <img src={img("IMG_0426-2")} alt="Передача товара от водителя к покупателю без распаковки" loading="lazy" />
                  <figcaption>Передача товара от водителя к покупателю без распаковки</figcaption>
                </figure>
              </Slider>
            </div>

            <div className="dostavka-text">
              <p>Расчет стоимости и сроков доставки по регионам рассчитывается нашими менеджерами отдельно для каждого клиента, с учетом габаритов и веса товара. Для любой точки Кыргызстана мы готовы предложить минимально короткие сроки и наиболее выгодную стоимость доставки.</p>
            </div>

            <div className="dostavka-table-wrap">
              <table className="dostavka-table">
                <thead>
                  <tr>
                    <th scope="col">Куда</th>
                    <th scope="col">Цена</th>
                    <th scope="col">Сроки доставки в рабочих днях по Кыргызстану</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>город Талас</td>
                    <td>Техника: от 1000 сом<br />Мебель: от 3000 сом</td>
                    <td>3-5 дней</td>
                  </tr>
                  <tr>
                    <td>города Чолпон-Ата и Каракол</td>
                    <td>Техника: от 1000 сом<br />Мебель: от 3000 сом</td>
                    <td>3-5 дней</td>
                  </tr>
                  <tr>
                    <td>города Нарын и Ат-Баши</td>
                    <td>Техника: от 1000 сом<br />Мебель: от 3000 сом</td>
                    <td>3-5 дней</td>
                  </tr>
                  <tr>
                    <td>Токтогул</td>
                    <td>Техника: от 2000 сом<br />Мебель: от 4000 сом</td>
                    <td>3-5 дней</td>
                  </tr>
                  <tr>
                    <td>город Ош</td>
                    <td>Техника: от 2000 сом<br />Мебель: от 4000 сом</td>
                    <td>4-5 дней</td>
                  </tr>
                  <tr>
                    <td>города Джалал-Абад и Баткен</td>
                    <td>Техника: от 2500 сом<br />Мебель: от 5500 сом</td>
                    <td>6-7 дней</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="dostavka-text">
              <p>Точную стоимость и сроки сообщит наш менеджер после оформления покупки. Приблизительная стоимость отправки товара указана в таблице:</p>
            </div>
            <div className="dostavka-text dostavka-note">
              <p>
                *Цены и сроки актуальны на первую половину 2024 года.<br />
                *Гарантия продавца на доставку действует только до автобазы.<br />
                *Дополнительная упаковка производится за дополнительную плату от 500 сом и только за упаковочный материал.<br />
                *Сроки и стоимость может меняться в зависимости от времени года, погоды, состояния дорог и доступности перевалов.
              </p>
            </div>

            <h3 className="dostavka-heading">Самовывоз</h3>
            <div className="dostavka-text">
              <p>Вы можете оформить заказ на самовывоз посетив ТК «Табылга» лично (наличными), либо оформив покупку онлайн через менеджера нашего call-центра (денежный перевод). Когда товар можно будет забрать, наш менеджер позвонит вам и сообщит об этом. Вместе с заказом вы может получить товарный и ККМ чек.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Dostavka;
