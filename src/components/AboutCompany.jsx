import { Link } from "react-router";
import { sanitizeHtml } from "../api/sanitize.js";
import { getPageBySlug } from "../api/wp.js";
import { useApi } from "../api/woocommerce.js";
import Loader from "./Loader.jsx";
import { usePageMeta } from "../seo/usePageMeta.js";

// WordPress page "О компании" (id 11) on tabilga.kg. Its content is edited in
// WP (Elementor), so the image, title and text are loaded live from the API and
// shown in this page's own layout/classes — same as tabilga.kg/о-компании/.
const ABOUT_SLUG = "о-компании";

function parseAbout(html) {
  const doc = new DOMParser().parseFromString(sanitizeHtml(html), "text/html");
  const img = doc.querySelector(".elementor-widget-image img") || doc.querySelector("img");
  const title = doc.querySelector(".elementor-heading-title");
  const texts = [...doc.querySelectorAll(".elementor-text-editor")]
    .map((el) => el.innerHTML.trim())
    .filter(Boolean);

  return {
    image: img
      ? {
          src: img.getAttribute("src"),
          srcSet: img.getAttribute("srcset") || undefined,
          sizes: img.getAttribute("sizes") || undefined,
          alt: img.getAttribute("alt") || "",
          width: img.getAttribute("width") || undefined,
          height: img.getAttribute("height") || undefined,
        }
      : null,
    titleHtml: title ? title.innerHTML : "",
    textHtml: texts.join(""),
  };
}

function AboutCompany() {
  const { data: page, loading, error } = useApi(() => getPageBySlug(ABOUT_SLUG), `page:${ABOUT_SLUG}`);
  const about = page ? parseAbout(page.content.rendered) : null;
  usePageMeta({ title: "О компании" });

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
                <Link to="/о-компании" title="О компании" aria-current="page">О компании</Link>
                <span className="ProductDetail-pagecrumbs-separator">»</span>
              </li>

            </ol>
          </nav>
        </div>
      </section>

    <section className="aboutPage">
      <div className="container">
        {loading && <Loader />}
        {error && <p>Не удалось загрузить страницу.</p>}
        {about && (
        <div className="grid grid-cols-1 md:grid-cols-[51.2%_48.8%] items-center">
          <div className="aboutPage-media">
            {about.image && (
              <img
                src={about.image.src}
                srcSet={about.image.srcSet}
                sizes={about.image.sizes}
                alt={about.image.alt}
                width={about.image.width}
                height={about.image.height}
                loading="lazy"
              />
            )}
          </div>

          <div className="aboutPage-info">
            <h1
              className="aboutPage-title"
              dangerouslySetInnerHTML={{ __html: about.titleHtml || sanitizeHtml(page.title.rendered) }}
            />
            <div className="aboutPage-text" dangerouslySetInnerHTML={{ __html: about.textHtml }} />
          </div>
        </div>
        )}
      </div>
    </section>
      </>
  );
}

export default AboutCompany;
