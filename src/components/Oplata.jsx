import { useState } from "react";
import { Link } from "react-router";

function OplataAccordion({ items }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="oplata-accordion">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div key={item.title} className={isOpen ? "oplata-toggle is-open" : "oplata-toggle"}>
            <button
              type="button"
              className="oplata-toggle-control"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : index)}
            >
              <span className="oplata-toggle-label">{item.title}</span>
              <i className={isOpen ? "fas fa-angle-up" : "fas fa-angle-down"} aria-hidden="true"></i>
            </button>
            {isOpen && (
              <div className="oplata-toggle-content">
                <p>{item.text}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

const itemsKg = [
  { title: "Накталай төлөм", text: "Сунушталган төлөм ыкмасы накталай, улуттук сом менен." },
  { title: "Накталай эмес төлөм", text: "Жекече талкууланат. Сиз сатуучу көрсөткөн реквизиттерге накталай эмес түрдө акча которо аласыз." },
  {
    title: "Бөлүп төлөө менен сатып алуу",
    text: "Бөлүп төлөө үчүн Бишкек шаарында жана Чүй облусунда каттоодо туруунуз керек. Буюмдун суммасына үстүнө 10% кошулат, баштапкы төлөм 40%, 50%, калган суммасы үч ай ичинде бирдей бөлүктөргө бөлүнүп төлөнөт. Бөлүп төлөөнүн максималдуу суммасы 100 000 сом.",
  },
  {
    title: "Алдын ала төлөмсүз насыяга сатып алуу",
    text: "«Табылга» соода комплексинин аймагында бир нече банктардын өкүлдөрү бар: KICB, Dos Credo Bank, Bank of Asia, EcoIslamicBank, «Бай Түшүм» Банкы жана МКК Аманат Кредит, алардан банктык шарттарда насыяга сатып алууларды жүргүзүүгө болот. Акыркы 6 ай үчүн эмгек акысы тууралуу маалымкат талап кылынат.",
  },
];

const itemsRu = [
  { title: "Наличная оплата", text: "Рекомендуемый способ оплаты — в наличной форме, в сомах (KGS)." },
  { title: "Безналичная оплата", text: "Обговаривается индивидуально. Вы можете перевести деньги в безналичной форме на реквизиты, указанные продавцом." },
  {
    title: "Покупка в рассрочку",
    text: "Для рассрочки Вам необходимо иметь прописку г. Бишкек и Чуйская область. Наценка на сумму товара составляет 10%, первоначальный взнос — 40%, 50% остальная сумма делится в равных частях на три месяца. Максимальная сумма рассрочки — 100 000 сом.",
  },
  {
    title: "Покупка в кредит без первоначального взноса",
    text: "На территории Торгового Комплекса Табылга есть представители нескольких банков: KICB, Dos Credo Банк, Банк Азии, ЭкоИсламикБанк, Бай Тушум Банк и Аманат Кредит, у которых вы можете оформить покупку в кредит на условиях банка. Требуется справка о заработной плате за последние 6 месяцев.",
  },
];

function Oplata() {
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
                <Link to="/Oplata" title="Оплата" aria-current="page">Оплата</Link>
                <span className="ProductDetail-pagecrumbs-separator">»</span>
              </li>
            </ol>
          </nav>
        </div>
      </section>

      <section className="oplata">
<div className="w-full lg:w-[790px] m-auto px-[15px]">
          <div className="oplata-inner grid grid-cols-1 gap-5">
            <h1 className="pagetitle">Төлөө ыкмасы</h1>
            <div className="oplata-text">
              <p>
                <b>Сатып алуунун ыңгайлуулугу үчүн сизге керектүү буюмдарга –</b>{" "}
                <strong><Link to="/Mebel">эмеректерге</Link></strong> (диван, уктоочу бөлмө, ашкана комплектиси ж.б.){" "}
                <b>жана </b>
                <strong><Link to="/">тиричилик техникасына</Link></strong> (муздаткыч, кир жуугуч машина, телевизор ж.б.){" "}
                <b>«Табылга» СКде төлөөнүн ар кандай жолдору сунушталат:</b>
              </p>
            </div>
            <OplataAccordion items={itemsKg} />
            <div className="oplata-text">
              <p>Төлөм жүргүзүүдөн мурун буюмдун техникалык мүнөздөмөсүнө, кепилдик шарттарына жана буюмдун туура иштешине ынаныңыз. Кассалык чекти жазууну унутпаңыз.</p>
            </div>

            <h1 className="oplata-title">Способы оплаты</h1>
            <div className="oplata-text">
              <p>
                <b>Для удобства совершения покупок Вам будут предложены различные способы оплатить желаемый товар — <Link to="/Mebel">мебель</Link></b>{" "}
                (диван, спальный гарнитур, кухонный гарнитур и др.){" "}
                <b>и <Link to="/">бытовую технику</Link></b> (холодильник, стиральная машина, телевизор и др.){" "}
                <b>в ТК «Табылга»:</b>
              </p>
            </div>
            <OplataAccordion items={itemsRu} />
            <div className="oplata-text">
              <p>Перед проведением оплаты удостоверьтесь в технических характеристиках товара, гарантийных условиях, исправной работе товара. Не забудьте выписать кассовый чек.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Oplata;
