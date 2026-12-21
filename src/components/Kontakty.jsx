import { useState } from "react";
import { Link } from "react-router";

function Kontakty() {
  const [captcha, setCaptcha] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    if (captcha !== "cup") {
      setStatus("error");
      return;
    }
    setStatus("sent");
    event.target.reset();
    setCaptcha("");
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
                <Link to="/kontakty" title="Контакты" aria-current="page">Контакты</Link>
                <span className="ProductDetail-pagecrumbs-separator">»</span>
              </li>
            </ol>
          </nav>
        </div>
      </section>

      <section className="kontakty">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[41.1%_58.9%] gap-y-10">
            <div className="kontakty-info">
              <h1 className="kontakty-title">Contacts us</h1>

              <p className="kontakty-hours">Телефон доверия ежедневно с 09:30 до 18:30</p>

              <a className="kontakty-phone grid grid-cols-[auto_1fr] items-center" href="tel:0505888880">
                <i className="kontakty-phone-icon fas fa-phone-alt" aria-hidden="true"></i>
                <span className="kontakty-phone-text">Тел 24/7: 0 505 888-880</span>
              </a>

              <p className="kontakty-text">звонки с мобильного телефона бесплатны</p>

              <p className="kontakty-text kontakty-email">
                Email: <a href="mailto:tabilgatrading@gmail.com">tabilgatrading@gmail.com</a>
              </p>

              <h3 className="kontakty-subtitle">Дарек:</h3>

              <h4 className="kontakty-address">
                Торговый комплекс «ТК» Табылга г.Бишкек,
                <br />
                проспект Жибек-Жолу №124 пересекает ул. Буденого,
                <br />
                район Аламединского рынка
                <br />
                Бишкек
              </h4>
            </div>

            <div className="kontakty-form-col">
              <h2 className="kontakty-form-title">Контакты</h2>

              <p className="kontakty-text">
                <strong>Call center (Круглосуточно Отвечаем)</strong>
              </p>

              <form className="kontakty-form grid grid-cols-1 gap-5" onSubmit={handleSubmit}>
                <label className="kontakty-label">
                  Ваше имя:
                  <input className="kontakty-field" type="text" name="your-name" placeholder="Введите свое имя" required />
                </label>

                <label className="kontakty-label">
                  Ваше email:
                  <input className="kontakty-field" type="email" name="your-email" placeholder="Введите свой email" required />
                </label>

                <label className="kontakty-label">
                  Телефон:
                  <input className="kontakty-field" type="tel" name="tel" placeholder="Введите свой Телефон" required />
                </label>

                <label className="kontakty-label">
                  Твое сообщение:
                  <textarea className="kontakty-field kontakty-textarea" name="your-message" placeholder="Введите ваше сообщение"></textarea>
                </label>

                <fieldset className="kontakty-captcha">
                  <legend className="kontakty-captcha-text">
                    Пожалуйста, докажите, что вы человек, выбрав<span> чашка</span>.
                  </legend>

                  <div className="grid grid-cols-[repeat(3,auto)] justify-start gap-2.5">
                    <label className={captcha === "cup" ? "kontakty-captcha-option is-selected" : "kontakty-captcha-option"}>
                      <input type="radio" name="kc_captcha" value="cup" aria-label="1" checked={captcha === "cup"} onChange={() => setCaptcha("cup")} />
                      <svg aria-hidden="true" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 512">
                        <path fill="currentColor" d="M192 384h192c53 0 96-43 96-96h32a128 128 0 000-256H120c-13 0-24 11-24 24v232c0 53 43 96 96 96zM512 96a64 64 0 010 128h-32V96h32zm48 384H48c-47 0-61-64-36-64h584c25 0 11 64-36 64z" />
                      </svg>
                    </label>

                    <label className={captcha === "flag" ? "kontakty-captcha-option is-selected" : "kontakty-captcha-option"}>
                      <input type="radio" name="kc_captcha" value="flag" aria-label="2" checked={captcha === "flag"} onChange={() => setCaptcha("flag")} />
                      <svg aria-hidden="true" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
                        <path fill="currentColor" d="M350 99c-54 0-98-35-166-35-25 0-47 4-68 12a56 56 0 004-24C118 24 95 1 66 0a56 56 0 00-34 102v386c0 13 11 24 24 24h16c13 0 24-11 24-24v-94c28-12 64-23 114-23 54 0 98 35 166 35 48 0 86-16 122-41 9-6 14-15 14-26V96c0-23-24-39-45-29-35 16-77 32-117 32z" />
                      </svg>
                    </label>

                    <label className={captcha === "tree" ? "kontakty-captcha-option is-selected" : "kontakty-captcha-option"}>
                      <input type="radio" name="kc_captcha" value="tree" aria-label="3" checked={captcha === "tree"} onChange={() => setCaptcha("tree")} />
                      <svg aria-hidden="true" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512">
                        <path fill="currentColor" d="M377 375l-83-87h34c21 0 32-25 17-40l-82-88h33c21 0 32-25 18-40L210 8c-10-11-26-11-36 0L70 120c-14 15-3 40 18 40h33l-82 88c-15 15-4 40 17 40h34L7 375c-15 16-4 41 17 41h120c0 33-11 49-34 68-12 9-5 28 10 28h144c15 0 22-19 10-28-20-16-34-32-34-68h120c21 0 32-25 17-41z" />
                      </svg>
                    </label>
                  </div>
                </fieldset>

                <div>
                  <button className="kontakty-submit" type="submit">Send Message</button>
                </div>

                {status === "error" && (
                  <p className="kontakty-response is-error">Пожалуйста, выберите правильную картинку.</p>
                )}
                {status === "sent" && (
                  <p className="kontakty-response is-success">Спасибо за Ваше сообщение. Оно было отправлено.</p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Kontakty;
