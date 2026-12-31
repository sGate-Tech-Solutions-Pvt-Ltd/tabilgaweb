import { useState } from "react";
import { Link } from "react-router";
import { sanitizeHtml } from "../api/sanitize.js";
import Slider from "react-slick";
import ClientOnly from "./ClientOnly.jsx";
import "slick-carousel/slick/slick.css";
import { getPageBySlug } from "../api/wp.js";
import { useApi } from "../api/woocommerce.js";
import Loader from "./Loader.jsx";
import { usePageMeta } from "../seo/usePageMeta.js";

/*
 * The WP REST API's content.rendered is raw Elementor HTML — useful for the
 * actual text/images/table data (which editors update in WordPress), not
 * useful for its styling (Elementor/JetElements CSS, which we don't load).
 * So instead of rendering that HTML directly, we parse it into plain data —
 * headings, paragraphs, image-carousel slides, table rows — and render that
 * data through the page's own hand-built markup and CSS classes (passed in
 * via `classes`), the same way the page looked before it was wired to the API.
 */
function parseWidgets(html) {
  const doc = new DOMParser().parseFromString(sanitizeHtml(html), "text/html");
  const widgets = doc.querySelectorAll(
    ".elementor-widget-heading, .elementor-widget-text-editor, .elementor-widget-jet-table, .elementor-widget-image-carousel, .elementor-widget-jet-accordion",
  );

  return [...widgets].flatMap((el) => {
    const id = el.dataset.id || Math.random().toString(36);

    if (el.classList.contains("elementor-widget-heading")) {
      const title = el.querySelector(".elementor-heading-title");
      if (!title) return [];
      const tag = title.tagName.toLowerCase();
      // Elementor headings can be set to any HTML tag (h1-h6, span, p, div, ...).
      // h1 is the page's own title; h2-h6 are subheadings; anything else (a
      // plain span/div/p) is usually a styled callout, not a real heading.
      const type = tag === "h1" ? "pageTitle" : /^h[2-6]$/.test(tag) ? "heading" : "notice";
      return [{ type, id, html: title.innerHTML }];
    }

    if (el.classList.contains("elementor-widget-text-editor")) {
      const text = el.querySelector(".elementor-text-editor");
      if (!text) return [];
      return [{ type: "text", id, html: text.innerHTML }];
    }

    if (el.classList.contains("elementor-widget-jet-table")) {
      const head = [...el.querySelectorAll(".jet-table__head-cell .jet-table__cell-text")].map((c) =>
        c.textContent.trim(),
      );
      const rows = [...el.querySelectorAll(".jet-table__body-row")].map((row) =>
        [...row.querySelectorAll(".jet-table__cell-text")].map((c) => c.textContent.trim()),
      );
      if (head.length === 0 && rows.length === 0) return [];
      return [{ type: "table", id, head, rows }];
    }

    if (el.classList.contains("elementor-widget-image-carousel")) {
      const slides = [...el.querySelectorAll(".swiper-slide")].map((slide) => ({
        src: slide.querySelector("img")?.getAttribute("src") || "",
        alt: slide.querySelector("img")?.getAttribute("alt") || "",
        caption: slide.querySelector(".elementor-image-carousel-caption")?.textContent.trim() || "",
      }));
      if (slides.length === 0) return [];
      return [{ type: "carousel", id, slides }];
    }

    if (el.classList.contains("elementor-widget-jet-accordion")) {
      const items = [...el.querySelectorAll(".jet-accordion__item")].map((item) => ({
        title: item.querySelector(".jet-toggle__label-text")?.textContent.trim() || "",
        html: item.querySelector(".jet-toggle__content-inner")?.innerHTML || "",
      }));
      if (items.length === 0) return [];
      return [{ type: "accordion", id, items }];
    }

    return [];
  });
}

function CarouselArrow({ className, onClick, direction, arrowClass }) {
  const isNext = direction === "next";
  const disabled = className?.includes("slick-disabled");
  return (
    <button
      type="button"
      className={`${arrowClass} ${isNext ? "is-next" : "is-prev"}${disabled ? " is-disabled" : ""}`}
      onClick={onClick}
      disabled={disabled}
      aria-label={isNext ? "Next slide" : "Previous slide"}
    >
      <i className={isNext ? "fas fa-chevron-right" : "fas fa-chevron-left"} aria-hidden="true"></i>
    </button>
  );
}

function sliderSettings(classes) {
  return {
    slidesToShow: 3,
    slidesToScroll: 1,
    infinite: false,
    autoplay: true,
    autoplaySpeed: 5000,
    speed: 500,
    pauseOnHover: true,
    dots: true,
    dotsClass: classes.dots,
    prevArrow: <CarouselArrow direction="prev" arrowClass={classes.arrow} />,
    nextArrow: <CarouselArrow direction="next" arrowClass={classes.arrow} />,
    responsive: [
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 480, settings: { slidesToShow: 1 } },
    ],
  };
}

function Accordion({ items, classes }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className={classes.accordion}>
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div key={index} className={isOpen ? `${classes.toggle} ${classes.toggleOpen}` : classes.toggle}>
            <button
              type="button"
              className={classes.toggleControl}
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : index)}
            >
              <span className={classes.toggleLabel}>{item.title}</span>
              <i className={isOpen ? "fas fa-angle-up" : "fas fa-angle-down"} aria-hidden="true"></i>
            </button>
            {isOpen && (
              <div className={classes.toggleContent} dangerouslySetInnerHTML={{ __html: item.html }} />
            )}
          </div>
        );
      })}
    </div>
  );
}

function Block({ block, classes }) {
  if (block.type === "pageTitle") {
    return <h1 className={classes.title} dangerouslySetInnerHTML={{ __html: block.html }} />;
  }

  if (block.type === "heading") {
    return <h3 className={classes.heading} dangerouslySetInnerHTML={{ __html: block.html }} />;
  }

  if (block.type === "notice") {
    return <p className={classes.notice} dangerouslySetInnerHTML={{ __html: block.html }} />;
  }

  if (block.type === "text") {
    return <div className={classes.text} dangerouslySetInnerHTML={{ __html: block.html }} />;
  }

  if (block.type === "carousel") {
    const slides = block.slides.map((slide, i) => (
      <figure className={classes.slide} key={i}>
        <img src={slide.src} alt={slide.alt} loading="lazy" />
        <figcaption>{slide.caption}</figcaption>
      </figure>
    ));
    return (
      <div className={classes.slider}>
        {/* Plain figures for SSR and the client's pre-hydrate render — see ClientOnly.jsx. */}
        <ClientOnly fallback={<>{slides}</>}>
          <Slider {...sliderSettings(classes)}>{slides}</Slider>
        </ClientOnly>
      </div>
    );
  }

  if (block.type === "accordion") {
    return <Accordion items={block.items} classes={classes} />;
  }

  if (block.type === "table") {
    return (
      <div className={classes.tableWrap}>
        <table className={classes.table}>
          {block.head.length > 0 && (
            <thead>
              <tr>
                {block.head.map((cell, i) => (
                  <th scope="col" key={i}>
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
          )}
          <tbody>
            {block.rows.map((row, ri) => (
              <tr key={ri}>
                {row.map((cell, ci) => (
                  <td key={ci}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  return null;
}

/*
 * Renders a WordPress page's content fetched live from the WP REST API, using
 * the page's own CSS classes (`classes`) rather than Elementor's — so editing
 * the page in WordPress updates the text/images/tables without a code change,
 * while the visual design stays the site's own.
 */
function WpPage({ slug, crumbLabel, path, classes }) {
  const { data: page, loading, error } = useApi(() => getPageBySlug(slug), slug);
  const blocks = page ? parseWidgets(page.content.rendered) : [];
  // Some pages show their title via Elementor's own heading widget (parsed
  // above); others rely on the theme's default page-title display, which
  // isn't part of content.rendered at all — fall back to the page's own title.
  if (page && !blocks.some((b) => b.type === "pageTitle")) {
    blocks.unshift({ type: "pageTitle", id: "page-title", html: sanitizeHtml(page.title.rendered) });
  }

  usePageMeta({ title: crumbLabel });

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
                <Link to={path} title={crumbLabel} aria-current="page">{crumbLabel}</Link>
                <span className="ProductDetail-pagecrumbs-separator">»</span>
              </li>
            </ol>
          </nav>
        </div>
      </section>

      <section className={classes.section}>
        <div className={classes.container}>
          {loading && <Loader />}
          {error && <p>Не удалось загрузить страницу.</p>}
          {page && (
            <div className="grid grid-cols-1 gap-5">
              {blocks.map((block) => (
                <Block block={block} classes={classes} key={block.id} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default WpPage;
