import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router";
import ProductGallery from "./ProductGallery.jsx";
import DiscountProducts from "./DiscountProducts.jsx";
import { useCart } from "./CartContext.jsx";
import Loader from "../components/Loader.jsx";
import {
  categoryLink,
  categoryTrail,
  decodeHtml,
  getProduct,
  getProductBySlug,
  priceHtml,
  productBadge,
  productLink,
  useApi,
  useCategories,
} from "../api/woocommerce.js";
import { getCaptchaChallenge, submitCallback } from "../api/callback.js";
import { usePageMeta } from "../seo/usePageMeta.js";

/*
 * Product page: /<product-slug>/ (same URL as tabilga.kg) or /product-details?id=123
 * From the API: breadcrumbs, gallery, name, price, categories, description,
 * sticky bar, "Товары по Скидке".
 * Same on every product (site template, also static on tabilga.kg):
 * call-back form, notice, contacts, address.
 */

// Breadcrumb trail: the product category with the longest parent chain
// (e.g. Пылесосы › для сухой уборки).
function useProductTrail(product) { 
  const categories = useCategories();
  return useMemo(() => {
    if (!product || !categories) return [];
    let best = [];
    for (const pc of product.categories) {
      const category = categories.find((c) => c.id === pc.id);
      const trail = category ? categoryTrail(categories, category) : [];
      if (trail.length > best.length) best = trail;
    }
    return best;
  }, [product, categories]);
}

// WooCommerce hides the rating stars entirely when a product has no reviews
// yet (wc_get_rating_html returns "" for a 0 rating) — tabilga.kg does the same.
function Stars({ rating = 0, reviewCount = 0 }) {
  const value = Number(rating) || 0;
  if (!value || !reviewCount) return null;
  return (
    <span className="ProductDetail-sticky-stars" aria-label={`Рейтинг ${value} из 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <i key={n} className={n <= Math.round(value) ? "fas fa-star" : "far fa-star"} aria-hidden="true"></i>
      ))}
    </span>
  );
}

// Main's buy bar (inline under the price + fixed bottom bar), filled with API data.
// showNamePrice={false}: inline bar (title and price are already shown above it)
// quantity/onQuantityChange: only the inline bar shows the qty stepper, as on tabilga.kg
// onBuy: runs when КУПИТЬ is clicked (adds the product to the cart), then /checkout opens as before
function ProductDetailStickyBar({
  name,
  price,
  rating,
  reviewCount,
  className = "",
  hidden = false,
  barRef,
  showNamePrice = true,
  quantity,
  onQuantityChange,
  onBuy,
}) {
  return (
    <div ref={barRef} className={`ProductDetailsticky ${className}`.trim()} aria-hidden={hidden || undefined}>
      {showNamePrice && (
        <>
          <div className="ProductDetail-sticky-col ProductDetail-sticky-name">
            <span>{name}</span>
          </div>
          <div className="ProductDetail-sticky-col">
            <span className="ProductDetail-sticky-price" dangerouslySetInnerHTML={{ __html: price }} />
          </div>
        </>
      )}
      {Number(rating) > 0 && reviewCount > 0 && (
        <div className="ProductDetail-sticky-col staricons">
          <Stars rating={rating} reviewCount={reviewCount} />
        </div>
      )}
      {onQuantityChange && (
        <div className="ProductDetail-sticky-col">
          <label className="ProductDetail-qty-label" htmlFor="product-quantity">
            Количество {name}
          </label>
          <input
            id="product-quantity"
            className="ProductDetail-qty"
            type="number"
            min="1"
            step="1"
            inputMode="numeric"
            value={quantity}
            tabIndex={hidden ? -1 : undefined}
            onChange={(e) => onQuantityChange(Math.max(1, Number(e.target.value) || 1))}
          />
        </div>
      )}
      <div className="ProductDetail-sticky-col">
        <Link
          to="/checkout"
          state={{ addedName: name }}
          className="ProductDetail-sticky-button"
          tabIndex={hidden ? -1 : undefined}
          onClick={onBuy}
        >
          КУПИТЬ
        </Link>
      </div>
    </div>
  );
}

/*
 * Image captcha, as on tabilga.kg: one of the icons is picked at random and
 * the visitor must select it. Unlike tabilga.kg's own (decorative, never
 * actually checked server-side — confirmed by testing it), which icon is
 * correct and whether the answer matches is decided by the Worker
 * (worker/gfCallback.js), not the browser: this component only renders
 * whatever challenge it issued and relays the pick back untouched.
 */
const CAPTCHA_ICONS = [
  {
    value: "heart",
    label: "Сердце",
    name: "сердце",
    viewBox: "0 0 576 512",
    path: "M415 24c-53 0-103 42-127 65-24-23-74-65-127-65C70 24 16 77 16 166c0 72 67 133 69 135l187 181c9 8 23 8 32 0l187-180c2-3 69-64 69-136 0-89-54-142-145-142z",
  },
  {
    value: "flag",
    label: "Флаг",
    name: "флаг",
    viewBox: "0 0 512 512",
    path: "M350 99c-54 0-98-35-166-35-25 0-47 4-68 12a56 56 0 004-24C118 24 95 1 66 0a56 56 0 00-34 102v386c0 13 11 24 24 24h16c13 0 24-11 24-24v-94c28-12 64-23 114-23 54 0 98 35 166 35 48 0 86-16 122-41 9-6 14-15 14-26V96c0-23-24-39-45-29-35 16-77 32-117 32z",
  },
  {
    value: "key",
    label: "Ключ",
    name: "ключ",
    viewBox: "0 0 512 512",
    path: "M512 176a176 176 0 01-209 173l-24 27a24 24 0 01-18 8h-37v40c0 13-11 24-24 24h-40v40c0 13-11 24-24 24H24c-13 0-24-11-24-24v-78c0-6 3-13 7-17l162-162a176 176 0 11343-55zm-176-48a48 48 0 1096 0 48 48 0 00-96 0z",
  },
];

const CAPTCHA_ERROR_MESSAGES = {
  phone: "Пожалуйста, укажите правильный номер телефона.",
  captcha: "Неверный выбор. Пожалуйста, попробуйте ещё раз.",
  upstream: "Не удалось отправить заявку. Попробуйте позже или позвоните нам напрямую.",
  "bad-request": "Не удалось отправить заявку. Попробуйте позже или позвоните нам напрямую.",
};

// "Перезвоните мне" form: phone + server-verified image captcha
// (worker/gfCallback.js), forwarded on success to tabilga.kg's Gravity Forms
// form #1 (the same "ПЕРЕЗВОНИТЕ МНЕ" form/entries the live site uses).
function CallbackForm({ productName }) {
  const [phone, setPhone] = useState("");
  const [captcha, setCaptcha] = useState("");
  const [challenge, setChallenge] = useState(null);
  const [challengeError, setChallengeError] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  // Guards against StrictMode's dev-only double effect invocation (mount →
  // cleanup → mount again): both calls can resolve, in either order, so a
  // request id — not AbortController timing — decides which response is
  // still wanted; a response from a superseded call is simply dropped.
  const requestIdRef = useRef(0);

  const fetchChallenge = async () => {
    const requestId = ++requestIdRef.current;
    setChallengeError(false);
    setChallenge(null);
    try {
      const result = await getCaptchaChallenge();
      if (requestIdRef.current === requestId) setChallenge(result);
    } catch {
      if (requestIdRef.current === requestId) setChallengeError(true);
    }
  };

  useEffect(() => {
    fetchChallenge();
  }, []);

  // Only a challenge whose icon actually matches one we can render counts —
  // anything else (including a malformed/incomplete response) is treated the
  // same as "no challenge yet", so the form can't be used with a mismatched
  // pick.
  const targetIcon = challenge && CAPTCHA_ICONS.find((icon) => icon.value === challenge.icon);
  const challengeReady = Boolean(targetIcon);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting) return;

    if (!/^[0-9+()\-\s]{9,}$/.test(phone.trim())) {
      setError(CAPTCHA_ERROR_MESSAGES.phone);
      return;
    }
    if (!captcha || !challengeReady) {
      setError("Пожалуйста, подтвердите, что вы человек.");
      return;
    }

    setSubmitting(true);
    setError("");
    try {
      const result = await submitCallback({
        phone: phone.trim(),
        product: productName,
        captcha,
        token: challenge.token,
      });

      if (result.ok) {
        setSent(true);
        return;
      }

      setError(CAPTCHA_ERROR_MESSAGES[result.error] || CAPTCHA_ERROR_MESSAGES.upstream);
      if (result.error === "captcha") {
        setCaptcha("");
        fetchChallenge();
      }
    } catch {
      setError(CAPTCHA_ERROR_MESSAGES.upstream);
    } finally {
      setSubmitting(false);
    }
  };

  const closeSentModal = () => {
    setSent(false);
    setPhone("");
    setCaptcha("");
    fetchChallenge();
  };

  return (
    <>
      {sent && (
        <div className="CallbackModal-overlay" role="presentation" onClick={closeSentModal}>
          <div
            className="CallbackModal"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="CallbackModal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button type="button" className="CallbackModal-close" onClick={closeSentModal} aria-label="Закрыть">
              &times;
            </button>
            <h3 id="CallbackModal-title" className="CallbackModal-title">
              ВАЖНО
            </h3>
            <p className="CallbackModal-body">
              Ваша заявка принята! Наш представитель скоро с вами свяжется. Если звонка не будет в течение 2
              часов, позвоните нам сами: 0505888880.
            </p>
          </div>
        </div>
      )}

      {/* translate="no": see the identical note on Kontakty.jsx's form. Tried
          keying the individual dynamic text nodes instead (so this section
          could stay translatable) — still crashed on the wrong-captcha path,
          where several of them (error message, legend, button) update at
          once and Chrome's translator can restructure *across* sibling
          boundaries, not just within one element. Excluding the whole form
          is the only version of this that's actually reliable; it stays in
          Russian under auto-translate, same tradeoff as Kontakty.jsx. */}
      <form className="ProductDetail-form notranslate" onSubmit={handleSubmit} noValidate translate="no">
        <label className="ProductDetail-label" htmlFor="ProductDetail-phone">
          Phone
        </label>
        <input
          id="ProductDetail-phone"
          className="ProductDetail-input"
          type="tel"
          name="phone"
          placeholder="0505888880"
          required
          value={phone}
          onChange={(event) => setPhone(event.target.value)}
        />
        <input type="hidden" name="product" value={productName} />

        <fieldset className="ProductDetail-captcha">
          {challengeError ? (
            <legend>
              Не удалось загрузить капчу.{" "}
              <button type="button" className="ProductDetail-captcha-refresh" onClick={() => fetchChallenge()}>
                Обновить
              </button>
            </legend>
          ) : (
            <legend>
              Пожалуйста, подтвердите, что вы человек, выбрав{" "}
              <span>{challengeReady ? targetIcon.name : "..."}</span>.
            </legend>
          )}
          {CAPTCHA_ICONS.map((icon) => (
            <label key={icon.value} className={captcha === icon.value ? "is-checked" : ""}>
              <input
                type="radio"
                name="captcha"
                value={icon.value}
                aria-label={icon.label}
                checked={captcha === icon.value}
                disabled={!challengeReady}
                onChange={() => {
                  setCaptcha(icon.value);
                  setError("");
                }}
              />
              <svg width="50" height="50" viewBox={icon.viewBox} aria-hidden="true">
                <path fill="currentColor" d={icon.path} />
              </svg>
            </label>
          ))}
        </fieldset>

        {error && (
          <p className="ProductDetail-form-message is-error" role="alert">
            {error}
          </p>
        )}

        <button type="submit" className="ProductDetail-button" disabled={submitting || !challengeReady}>
          {submitting ? "Отправка..." : "Перезвоните мне"}
        </button>
      </form>
    </>
  );
}

// slug prop: from a tabilga.kg-style URL, e.g. /kuhonnyj-garnitur-gabrijella-new/
function ProductDetails({ slug: slugFromPath }) {
  const { addItem } = useCart();
  const inlineBarRef = useRef(null);
  const [showStickyBar, setShowStickyBar] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [searchParams] = useSearchParams();
  // also still: /product-details?id=123  or  /product-details?slug=news-lotereya-tabylga-4
  const id = slugFromPath ? null : searchParams.get("id");
  const slug = slugFromPath ?? searchParams.get("slug");

  const { data: product, loading, error } = useApi(
    (signal) => (id ? getProduct(id, signal) : getProductBySlug(slug, signal)),
    id ? `product:${id}` : slug ? `product-slug:${slug}` : null,
  );
  const trail = useProductTrail(product);

  // Fresh quantity for each product page (slug/id navigation reuses this component).
  useEffect(() => {
    setQuantity(1);
  }, [product?.id]);

  // Show the fixed bottom bar once the inline buy bar has scrolled out of view at the top.
  // (Must run before the early returns below; re-checks when the product loads.)
  useEffect(() => {
    const handleScroll = () => {
      const inlineBar = inlineBarRef.current;
      if (!inlineBar) return;
      setShowStickyBar(inlineBar.getBoundingClientRect().bottom <= 0);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [product]);

  const notFound = (!id && !slug) || error;
  const name = product ? decodeHtml(product.name) : "";

  // Always called (rules of hooks): product arrives asynchronously, so a
  // later render of this same instance can flip the early returns below.
  usePageMeta({
    title: notFound ? "Товар не найден" : name,
    path: product ? productLink(product) : null,
    og: product ? { title: name, type: "product", image: product.images[0]?.src } : undefined,
  });

  if (notFound) {
    return (
      <div className="container">
        <p className="homeStatus">Товар не найден.</p>
      </div>
    );
  }

  if (loading && !product) {
    return <Loader />;
  }

  const price = priceHtml(product);
  const badge = productBadge(product);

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
                <Link to={productLink(product)} title={name} aria-current="page">
                  {name}
                </Link>
                <span className="ProductDetail-pagecrumbs-separator">»</span>
              </li>
            </ol>
          </nav>
        </div>
      </section>

      <section className="ProductDetail">
        <div className="container">
          <div className="ProductDetail-card">
            <div className="grid grid-cols-1 lg:grid-cols-[46%_54%]">
              <div>
                <ProductGallery key={product.id} images={product.images} name={name} />
              </div>

              <div>
                <div className="ProductDetail-info">
                  <nav className="ProductDetail-breadcrumbs" aria-label="Breadcrumb">
                    <Link to="/">Табылга</Link>
                    {trail.map((c) => (
                      <span key={c.id} style={{ display: "contents" }}>
                        <i className="fas fa-angle-right" aria-hidden="true"></i>
                        <Link to={categoryLink(c)}>{decodeHtml(c.name)}</Link>
                      </span>
                    ))}
                    <i className="fas fa-angle-right" aria-hidden="true"></i>
                    <span>{name}</span>
                  </nav>

                  {badge && <span className="ProductDetail-badge">{badge}</span>}
                  <h1 className="ProductDetail-title">{name}</h1>
                  <p className="ProductDetail-price" dangerouslySetInnerHTML={{ __html: price }} />

                  <CallbackForm key={product.id} productName={name} />

                  {/* Some entries (e.g. the "Лотерея" news posts) are real
                      WooCommerce products but not purchasable — tabilga.kg
                      renders no add-to-cart UI at all for those, not even a
                      stock notice, since there's nothing to add to cart. */}
                  {product.is_purchasable &&
                    (product.is_in_stock ? (
                      <ProductDetailStickyBar
                        barRef={inlineBarRef}
                        showNamePrice={false}
                        name={name}
                        price={price}
                        rating={product.average_rating}
                        reviewCount={product.review_count}
                        quantity={quantity}
                        onQuantityChange={setQuantity}
                        onBuy={() => addItem(product, quantity)}
                      />
                    ) : (
                      // As on tabilga.kg: the quantity/buy form is replaced by this
                      // notice, not just disabled — there's nothing to add to cart.
                      <p ref={inlineBarRef} className="stock out-of-stock">
                        Распродано
                      </p>
                    ))}

                  {product.categories.length > 0 && (
                    <div className="ProductDetail-meta">
                      Категории:{" "}
                      {product.categories.map((c, i) => (
                        <span key={c.id}>
                          <Link to={categoryLink(c)}>{decodeHtml(c.name)}</Link>
                          {i < product.categories.length - 1 && ", "}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="ProductDetail-tabs">
              <ul>
                <li>
                  <span className="is-active">Описание</span>
                </li>
              </ul>
            </div>

            {/* description is WooCommerce HTML from the product editor */}
            <div
              className="ProductDetail-description"
              dangerouslySetInnerHTML={{ __html: product.description }}
            />

            <p className="ProductDetail-notice">
              Табылга соода борборуна келээрден мурда бизде болгон таварлардын бар жогун байланышып алып келиниздер.
              <br />
              <br />
              Перед покупкой пожалуйста уточняйте цену и наличие товара на месте.
            </p>
  
            <h4 className="ProductDetail-subtitle">Где находится Табылга?</h4>
  
            <div className="ProductDetail-contacts">
              <strong>Позвоните нам, 24/7:</strong>{" "}
              <Link to="tel:0505888880">0 505 88-88-80</Link>,{" "}
              <Link to="tel:0505334433">0 505 33-44-33</Link>,{" "}
              <Link to="tel:0555334433">0 555 33-44-33</Link>
              <br />
              <strong>Напишите нам в:</strong>{" "}
              <i className="fab fa-whatsapp ProductDetail-whatsapp" aria-hidden="true"></i>{" "}
              <Link to="#">WhatsApp</Link>{" "}
              <i className="fab fa-facebook-square ProductDetail-facebook" aria-hidden="true"></i>{" "}
              <Link to="#">Facebook</Link>
              <br />
              <strong>Посмотрите нас в:</strong>{" "}
              <i className="fab fa-instagram ProductDetail-instagram" aria-hidden="true"></i>{" "}
              <Link to="#">Instagram</Link>{" "}
              <i className="fab fa-youtube ProductDetail-youtube" aria-hidden="true"></i>{" "}
              <Link to="#">YouTube</Link>
            </div>
  
            <div className="ProductDetail-address">
              <strong>Дарек:</strong> Бишкек ш., «Табылга» соода борбору, Жибек-Жолу/Буденого, 150. Аламүдүн базарынын аянты.{" "}
              <Link to="https://www.google.com/maps/place/The+Tabylga+Shopping+Center/@42.8879438,74.6369501,17z/data=!4m5!3m4!1s0x0:0x762ef4d51c1574df!8m2!3d42.8877778!4d74.6386111?hl=kg">
                Кантип барса болот =&gt;
              </Link>
              <br />
              <strong>Адрес:</strong> г. Бишкек, торговый комплекс «Таблыга», Жибек-Жолу/Буденого, 150. Район Аламединского базара.{" "}
              <Link to="https://www.google.com/maps/place/The+Tabylga+Shopping+Center/@42.8879438,74.6369501,17z/data=!4m5!3m4!1s0x0:0x762ef4d51c1574df!8m2!3d42.8877778!4d74.6386111?hl=ru">
                Как проехать =&gt;
              </Link>
            </div>
          </div>
        </div>
      </section>

      <DiscountProducts excludeId={product.id} />

      {product.is_purchasable && product.is_in_stock && (
        <ProductDetailStickyBar
          name={name}
          price={price}
          rating={product.average_rating}
          reviewCount={product.review_count}
          className={`is-fixed${showStickyBar ? " is-visible" : ""}`}
          hidden={!showStickyBar}
          onBuy={() => addItem(product, quantity)}
        />
      )}
    </>
  );
}

export default ProductDetails;
