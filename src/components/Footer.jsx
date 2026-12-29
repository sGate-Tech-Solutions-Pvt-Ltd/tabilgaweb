import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";

/*
 * Replicates tabilga.kg's own "WWW.NET.KG" counter snippet (<!-- WWW.NET.KG,
 * code for http://www.tabilga.kg --> in its page source) widget-for-widget —
 * same query params, same order, same cookie — rather than the plain
 * <noscript> fallback image, which net.kg itself only falls back to when JS
 * is off. id=6903 is tabilga.kg's own registered id with net.kg, not ours;
 * kept as-is since this widget is what identifies tabilga.kg traffic to it.
 */
function netKgSrc() {
  document.cookie = "astratop=1; path=/";
  let javaEnabled = false;
  try {
    javaEnabled = navigator.javaEnabled?.() ?? false;
  } catch {
    /* navigator.javaEnabled() is removed in some browsers */
  }
  const isIE = navigator.appName?.substring(0, 3) === "Mic";
  // Built the same way as live's own script: with escape() specifically,
  // not encodeURIComponent/URLSearchParams — escape() leaves "/" alone
  // (only ":" etc. become %XX), so refer/page come out identical to what
  // tabilga.kg's script itself sends (confirmed against its actual output).
  const params = [
    "id=6903",
    `refer=${escape(document.referrer)}`,
    `page=${escape(window.location.href)}`,
    `c=${document.cookie ? "yes" : "now"}`,
    `java=${javaEnabled ? "yes" : "now"}`,
    `razresh=${screen.width}x${screen.height}`,
    `cvet=${isIE ? screen.colorDepth : screen.pixelDepth}`,
    "jscript=1.3",
    `rand=${Math.random()}`,
  ].join("&");
  return `https://www.net.kg/img.php?${params}`;
}

function NetKgCounter() {
  const [src, setSrc] = useState(null);
  // tabilga.kg is a real multi-page site, so its script's "page" param is
  // fresh on every load; this is a client-routed SPA, so Footer's own mount
  // (part of MainLayout, outside <Outlet>) survives a navigation — recompute
  // on each pathname/search change, same effect as a fresh page load's would.
  const { pathname, search } = useLocation();

  useEffect(() => {
    setSrc(netKgSrc());
  }, [pathname, search]);

  if (!src) return null;
  return (
    <a href="https://www.net.kg/stat.php?id=6903&fromsite=6903" target="_blank" rel="noopener noreferrer" className="sitname">
      <img src={src} border="0" alt="WWW.NET.KG" width="88" height="31" />
    </a>
  );
}

function Footer() {
  return (
    <>
      <footer className="footer">
        <div className="footer-top">
          <div className="footer-container">
            <div className="grid grid-cols-12 gap-x-5 gap-y-4">
              <div className="col-span-12 md:col-span-6">
                <div className="footer-info">
                  <Link to="/" className="footer-logo">
                    <img
                      src="/images/footer-tabilga-logo.png"
                      alt="Табылга"
                      width="410"
                      height="107"
                    />
                  </Link>

                  <h2 className="footer-title">Дарек (Адрес):</h2>
                  <div className="footer-address">
                    <p>
                      г.Бишкек,{" "}
                      <strong>Торговый Комплекс (Центр) «Табылга»</strong>,
                      проспект Жибек-Жолу №150&nbsp; (пересекает ул. Буденого),
                      <br />
                      район Аламединского рынка
                    </p>
                    <p>Город Бишкек, Кыргызстан</p>
                  </div>

                  <ul className="footer-links">
                    <li>
                      <Link to="/lotereya">Лотерея</Link>
                    </li>
                    <li>
                      <Link to="mailto:tabilgatrading@gmail.com">
                        tabilgatrading@gmail.com
                      </Link>
                    </li>
                  </ul>

                  <h3 className="footer-social-title">Социальные Сети:</h3>
                  <ul className="footer-social">
                    <li>
                      <a
                        href="https://m.facebook.com/tabilga150/"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Facebook"
                      >
                        <i className="fab fa-facebook-f" aria-hidden="true"></i>
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://www.instagram.com/tabylga_tk"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Instagram"
                      >
                        <i className="fab fa-instagram" aria-hidden="true"></i>
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://www.youtube.com/channel/UCG5yqaeJjIEpR0X69QPo5xw"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="YouTube"
                      >
                        <i className="fab fa-youtube" aria-hidden="true"></i>
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://ok.ru/profile/578151013601"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Одноклассники"
                      >
                        <i
                          className="fab fa-odnoklassniki"
                          aria-hidden="true"
                        ></i>
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://vk.com/tk_tabylga"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="ВКонтакте"
                      >
                        <i className="fab fa-vk" aria-hidden="true"></i>
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://www.facebook.com/tabilga.tsentr.bytovoy.tekhniki"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Facebook (Табылга Центр)"
                      >
                        <i className="fab fa-facebook" aria-hidden="true"></i>
                      </a>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="col-span-12 md:col-span-6">
                <div className="footer-map">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2923.286022620066!2d74.63691291510716!3d42.88791177915497!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x389eb79e160f7e79%3A0x762ef4d51c1574df!2sThe%20Tabylga%20Shopping%20Center!5e0!3m2!1sen!2sin!4v1584972696973!5m2!1sen!2sin"
                    title="Табылга на карте"
                    loading="lazy"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-container">
            <div className="grid grid-cols-12 gap-x-5 gap-y-4">
              <div className="order-last col-span-12 md:order-none md:col-span-4">
                <p className="footer-copyright">
                  © 2010-2026 Tabilga.kg. Shopping Complex (Center) «Tabylga».
                </p>
              </div>

              <div className="col-span-12 md:col-span-4">
                <div className="footer-mobile-email">
                  <Link to="mailto:tabilgatrading@gmail.com">
                    <i className="far fa-envelope" aria-hidden="true"></i>
                    tabilgatrading@gmail.com
                  </Link>
                </div>

                <div className="footer-about">
                  <Link to="/о-компании">О компании</Link>
                </div>

                <div className="footer-mobile-login">
                  <Link to="#">
                    <i className="far fa-user" aria-hidden="true"></i>
                    Войти / Регистрация
                  </Link>
                </div>
              </div>

              <div className="col-span-12 md:col-span-4">
                <div className="footer-payments">
                  <img
                    src="/images/pay.svg"
                    alt="PayPal, Visa, MasterCard, Discover, American Express"
                    width="268"
                    height="20"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-strip">
          <button
            type="button"
            className="footer-up"
            aria-label="Наверх"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <i className="fas fa-chevron-up" aria-hidden="true"></i>
          </button>
        </div>

        <Link to="tel:+996505888880" className="footer-call">
          <i className="fas fa-phone-alt" aria-hidden="true"></i>
          Позвонить
        </Link>
      </footer>

      <NetKgCounter />
    </>
  );
}

export default Footer;
