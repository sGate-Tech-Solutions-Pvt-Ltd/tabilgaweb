import { useEffect, useState } from "react";
import { Link } from "react-router";
import { sanitizeHtml } from "../api/sanitize.js";
import { getPageBySlug, fetchPageHtmlFresh } from "../api/wp.js";
import { useApi } from "../api/woocommerce.js";
import { usePageMeta } from "../seo/usePageMeta.js";

const CF7_FEEDBACK_URL = "https://www.tabilga.kg/wp-json/contact-form-7/v1/contact-forms/5/feedback";

/*
 * Only the left-hand info column (title, hours, phone, email, address) comes
 * from the WP page's content — the contact form on the right is WordPress's
 * Contact Form 7 plugin, a server-side form shortcode with no content to pull,
 * so it stays hand-built here, same as before this page was wired to the API.
 */
function parseContactInfo(html) {
  const doc = new DOMParser().parseFromString(sanitizeHtml(html), "text/html");
  const texts = [...doc.querySelectorAll(".elementor-widget-text-editor .elementor-text-editor")];
  const headings = [...doc.querySelectorAll(".elementor-widget-heading .elementor-heading-title")];

  const phoneText = doc.querySelector(".elementor-widget-icon-list .elementor-icon-list-text")?.textContent.trim() || "";
  const phoneDigits = (phoneText.match(/\d/g) || []).join("");

  return {
    title: headings[0]?.textContent.trim() || "",
    hours: texts[0]?.textContent.trim() || "",
    phoneText,
    phoneDigits,
    note: texts[1]?.textContent.trim() || "",
    emailHtml: texts[2]?.innerHTML || "",
    addressTitle: headings[1]?.textContent.trim() || "",
    addressHtml: texts[3]?.querySelector("h4")?.innerHTML || texts[3]?.innerHTML || "",
  };
}

/*
 * The contact form's CAPTCHA (cf7ic plugin) issues a fresh prompt word, icon
 * set and server-side answer hash on every page render, so it has to be
 * fetched anew each time (not the cached page) and submitted straight to
 * WordPress's own Contact Form 7 feedback endpoint — that's the only place
 * that actually knows which hash is correct.
 */
function parseCf7Form(html) {
  const doc = new DOMParser().parseFromString(
    sanitizeHtml(html, { USE_PROFILES: { html: true, svg: true, svgFilters: true } }),
    "text/html",
  );
  const form = doc.querySelector(".wpcf7-form");
  const wrap = doc.querySelector(".kc_captcha");
  if (!form || !wrap) return null;

  const hidden = {};
  form.querySelectorAll('input[type="hidden"]').forEach((input) => {
    hidden[input.name] = input.value;
  });

  const honeypotInput = wrap.querySelector('input[name^="kc_honeypot"]');
  const tokenInput = wrap.querySelector('input[name="kc_token"]');

  const word = wrap.querySelector(".cf7ic_instructions span")?.textContent.trim() || "";
  const options = [...wrap.querySelectorAll("label")]
    .map((label) => ({
      value: label.querySelector("input")?.getAttribute("value") || "",
      ariaLabel: label.querySelector("input")?.getAttribute("aria-label") || "",
      svgHtml: label.querySelector("svg")?.outerHTML || "",
    }))
    .filter((option) => option.value && option.svgHtml);

  if (!word || options.length === 0) return null;

  return {
    word,
    options,
    hidden,
    honeypotName: honeypotInput?.getAttribute("name") || "kc_honeypot",
    tokenName: tokenInput?.getAttribute("name") || "kc_token",
    tokenValue: tokenInput?.getAttribute("value") || "",
  };
}

function Kontakty() {
  const { data: page } = useApi(() => getPageBySlug("kontakty"), "kontakty");
  const info = page ? parseContactInfo(page.content.rendered) : null;
  usePageMeta({ title: "Контакты" });

  const [form, setForm] = useState(null);
  const [captchaLoading, setCaptchaLoading] = useState(true);
  const [captcha, setCaptcha] = useState("");
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState("");
  const [message, setMessage] = useState("");

  const fetchCaptcha = async () => {
    setCaptchaLoading(true);
    setCaptcha("");
    try {
      const html = await fetchPageHtmlFresh("kontakty");
      setForm(parseCf7Form(html));
    } catch {
      setForm(null);
    } finally {
      setCaptchaLoading(false);
    }
  };

  useEffect(() => {
    fetchCaptcha();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!form) return;

    if (!captcha) {
      setStatus("error");
      setMessage("Пожалуйста, выберите картинку.");
      return;
    }

    const el = event.target;
    const formData = new FormData();
    Object.entries(form.hidden).forEach(([name, value]) => formData.append(name, value));
    formData.append("your-name", el["your-name"].value);
    formData.append("your-email", el["your-email"].value);
    formData.append("tel-906", el["tel-906"].value);
    formData.append("your-message", el["your-message"].value);
    formData.append("kc_captcha", captcha);
    formData.append(form.honeypotName, "");
    formData.append(form.tokenName, form.tokenValue);

    setSending(true);
    setStatus("");
    setMessage("");

    try {
      const res = await fetch(CF7_FEEDBACK_URL, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });
      const data = await res.json();

      if (data.status === "mail_sent") {
        setStatus("sent");
        setMessage("Спасибо за Ваше сообщение. Оно было отправлено.");
        el.reset();
      } else {
        setStatus("error");
        // WordPress replies in English (the form's _wpcf7_locale is en_US even
        // though its labels are Russian) — translate the one error a user can
        // actually act on; anything else falls back to a generic message.
        const captchaError = data.invalid_fields?.some((field) => field.into?.includes("kc_captcha"));
        setMessage(captchaError ? "Пожалуйста, выберите правильную картинку." : "Не удалось отправить сообщение. Проверьте поля формы.");
      }
    } catch {
      setStatus("error");
      setMessage("Что-то пошло не так. Попробуйте позже.");
    } finally {
      setSending(false);
      fetchCaptcha();
    }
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
              <h1 className="kontakty-title">{info?.title}</h1>

              <p className="kontakty-hours">{info?.hours}</p>

              {info?.phoneDigits && (
                <a className="kontakty-phone grid grid-cols-[auto_1fr] items-center" href={`tel:${info.phoneDigits}`}>
                  <i className="kontakty-phone-icon fas fa-phone-alt" aria-hidden="true"></i>
                  <span className="kontakty-phone-text">{info.phoneText}</span>
                </a>
              )}

              <p className="kontakty-text">{info?.note}</p>

              <p className="kontakty-text kontakty-email" dangerouslySetInnerHTML={{ __html: info?.emailHtml || "" }} />

              <h3 className="kontakty-subtitle">{info?.addressTitle}</h3>

              <h4 className="kontakty-address" dangerouslySetInnerHTML={{ __html: info?.addressHtml || "" }} />
            </div>

            <div className="kontakty-form-col">
              <h2 className="kontakty-form-title">Контакты</h2>

              <p className="kontakty-text">
                <strong>Call center (Круглосуточно Отвечаем)</strong>
              </p>

              {/*
               * translate="no": Chrome's auto-translate rewrites this form's text
               * nodes, and when submitting triggers several state updates at once
               * (button text, status message, captcha refresh, field reset) React
               * tries to patch DOM nodes Translate has already replaced, crashing
               * the whole app to a blank screen ("Failed to execute 'removeChild'
               * on 'Node'" — a known React/Google Translate conflict). Excluding
               * this form from translation avoids it.
               */}
              <form className="kontakty-form notranslate grid grid-cols-1 gap-5" onSubmit={handleSubmit} translate="no">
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
                  <input className="kontakty-field" type="tel" name="tel-906" placeholder="Введите свой Телефон" required />
                </label>

                <label className="kontakty-label">
                  Твое сообщение:
                  <textarea className="kontakty-field kontakty-textarea" name="your-message" placeholder="Введите ваше сообщение"></textarea>
                </label>

                <fieldset className="kontakty-captcha">
                  {captchaLoading ? (
                    <legend className="kontakty-captcha-text">Загрузка капчи...</legend>
                  ) : form ? (
                    <>
                      <legend className="kontakty-captcha-text">
                        Пожалуйста, докажите, что вы человек, выбрав<span> {form.word}</span>.
                      </legend>

                      <div className="flex items-center gap-2.5">
                        <div className="grid grid-cols-[repeat(3,auto)] justify-start gap-2.5">
                          {form.options.map((option) => (
                            <label
                              key={option.value}
                              className={captcha === option.value ? "kontakty-captcha-option is-selected" : "kontakty-captcha-option"}
                            >
                              <input
                                type="radio"
                                name="kc_captcha"
                                value={option.value}
                                aria-label={option.ariaLabel}
                                checked={captcha === option.value}
                                onChange={() => setCaptcha(option.value)}
                              />
                              <span dangerouslySetInnerHTML={{ __html: option.svgHtml }} />
                            </label>
                          ))}
                        </div>

                        <button
                          type="button"
                          className="kontakty-captcha-refresh"
                          onClick={fetchCaptcha}
                          title="Обновить капчу"
                          aria-label="Обновить капчу"
                        >
                          <i className="fas fa-sync-alt" aria-hidden="true"></i>
                        </button>
                      </div>
                    </>
                  ) : (
                    <div className="flex items-center gap-2.5">
                      <legend className="kontakty-captcha-text is-error">Не удалось загрузить капчу.</legend>
                      <button type="button" className="kontakty-captcha-refresh" onClick={fetchCaptcha}>
                        <i className="fas fa-sync-alt" aria-hidden="true"></i>
                      </button>
                    </div>
                  )}
                </fieldset>

                <div>
                  <button className="kontakty-submit" type="submit" disabled={sending}>
                    {sending ? "Отправка..." : "Send Message"}
                  </button>
                </div>

                {status === "error" && <p className="kontakty-response is-error">{message}</p>}
                {status === "sent" && <p className="kontakty-response is-success">{message}</p>}
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Kontakty;
