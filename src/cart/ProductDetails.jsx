import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router";
import ProductGallery from "./ProductGallery.jsx";
import DiscountProducts from "./DiscountProducts.jsx";
import {
  categoryLink,
  categoryTrail,
  decodeHtml,
  getProduct,
  getProductBySlug,
  priceHtml,
  productLink,
  useApi,
  useCategories, 
} from "../api/woocommerce.js";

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

function Stars({ rating = 0 }) {
  const value = Number(rating) || 0;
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
function ProductDetailStickyBar({ name, price, rating, className = "", hidden = false, barRef, showNamePrice = true }) {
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
      <div className="ProductDetail-sticky-col staricons">
        <Stars rating={rating} />
      </div>
      <div className="ProductDetail-sticky-col">
        <Link to="/checkout" className="ProductDetail-sticky-button" tabIndex={hidden ? -1 : undefined}>
          <i className="fas fa-shopping-cart" aria-hidden="true"></i>
          КУПИТЬ
        </Link>
      </div>
    </div>
  );
}

// slug prop: from a tabilga.kg-style URL, e.g. /kuhonnyj-garnitur-gabrijella-new/
function ProductDetails({ slug: slugFromPath }) {
  const [captcha, setCaptcha] = useState("");
  const inlineBarRef = useRef(null);
  const [showStickyBar, setShowStickyBar] = useState(false);
  const [searchParams] = useSearchParams();
  // also still: /product-details?id=123  or  /product-details?slug=news-lotereya-tabylga-4
  const id = slugFromPath ? null : searchParams.get("id");
  const slug = slugFromPath ?? searchParams.get("slug");

  const { data: product, loading, error } = useApi(
    (signal) => (id ? getProduct(id, signal) : getProductBySlug(slug, signal)),
    id ? `product:${id}` : slug ? `product-slug:${slug}` : null,
  );
  const trail = useProductTrail(product);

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

  if ((!id && !slug) || error) {
    return (
      <div className="container">
        <p className="homeStatus">Товар не найден.</p>
      </div>
    );
  }

  if (loading && !product) {
    return (
      <div className="container">
        <p className="homeStatus">Загрузка...</p>
      </div>
    );
  }

  const name = decodeHtml(product.name);
  const price = priceHtml(product);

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

                  <h1 className="ProductDetail-title">{name}</h1>
                  <p className="ProductDetail-price" dangerouslySetInnerHTML={{ __html: price }} />

                  <ProductDetailStickyBar
                    barRef={inlineBarRef}
                    showNamePrice={false}
                    name={name}
                    price={price}
                    rating={product.average_rating}
                  />

                  <form
                    className="ProductDetail-form"
                    onSubmit={(event) => event.preventDefault()}
                  >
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
                    />
  
                    <fieldset className="ProductDetail-captcha">
                      <legend>
                        Пожалуйста, подтвердите, что вы человек, выбрав <span>флаг</span>.
                      </legend>
                      <label className={captcha === "heart" ? "is-checked" : ""}>
                        <input
                          type="radio"
                          name="captcha"
                          value="heart"
                          aria-label="Сердце"
                          onChange={() => setCaptcha("heart")}
                        />
                        <svg width="50" height="50" viewBox="0 0 576 512" aria-hidden="true">
                          <path fill="currentColor" d="M415 24c-53 0-103 42-127 65-24-23-74-65-127-65C70 24 16 77 16 166c0 72 67 133 69 135l187 181c9 8 23 8 32 0l187-180c2-3 69-64 69-136 0-89-54-142-145-142z" />
                        </svg>
                      </label>
                      <label className={captcha === "flag" ? "is-checked" : ""}>
                        <input
                          type="radio"
                          name="captcha"
                          value="flag"
                          aria-label="Флаг"
                          onChange={() => setCaptcha("flag")}
                        />
                        <svg width="50" height="50" viewBox="0 0 512 512" aria-hidden="true">
                          <path fill="currentColor" d="M350 99c-54 0-98-35-166-35-25 0-47 4-68 12a56 56 0 004-24C118 24 95 1 66 0a56 56 0 00-34 102v386c0 13 11 24 24 24h16c13 0 24-11 24-24v-94c28-12 64-23 114-23 54 0 98 35 166 35 48 0 86-16 122-41 9-6 14-15 14-26V96c0-23-24-39-45-29-35 16-77 32-117 32z" />
                        </svg>
                      </label>
                      <label className={captcha === "key" ? "is-checked" : ""}>
                        <input
                          type="radio"
                          name="captcha"
                          value="key"
                          aria-label="Ключ"
                          onChange={() => setCaptcha("key")}
                        />
                        <svg width="50" height="50" viewBox="0 0 512 512" aria-hidden="true">
                          <path fill="currentColor" d="M512 176a176 176 0 01-209 173l-24 27a24 24 0 01-18 8h-37v40c0 13-11 24-24 24h-40v40c0 13-11 24-24 24H24c-13 0-24-11-24-24v-78c0-6 3-13 7-17l162-162a176 176 0 11343-55zm-176-48a48 48 0 1096 0 48 48 0 00-96 0z" />
                        </svg>
                      </label>
                    </fieldset>
  
                    <button type="submit" className="ProductDetail-button">
                      Перезвоните мне
                    </button>
                  </form>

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

      <ProductDetailStickyBar
        name={name}
        price={price}
        rating={product.average_rating}
        className={`is-fixed${showStickyBar ? " is-visible" : ""}`}
        hidden={!showStickyBar}
      />
    </>
  );
}

export default ProductDetails;
