import { Link } from "react-router";
import { sanitizeHtml } from "../api/sanitize.js";
import { getPageBySlug } from "../api/wp.js";
import { useApi } from "../api/woocommerce.js";
import { usePageMeta } from "../seo/usePageMeta.js";

/*
 * Unlike the other menu pages, Arenda's whole body lives in a single
 * Elementor text-editor widget — one rich HTML blob (a figure, a quote, body
 * paragraphs, a list, a red "call now" line) instead of separate widgets. We
 * split it back into those same pieces so each still gets the page's own
 * existing CSS class (.arenda-figure, .arenda-quote, .arenda-list, ...)
 * rather than dumping the raw HTML through as one undifferentiated block.
 */
function parseArenda(html) {
  const doc = new DOMParser().parseFromString(sanitizeHtml(html), "text/html");
  const container = doc.querySelector(".elementor-text-editor");
  if (!container) return [];

  return [...container.children].flatMap((el, index) => {
    const tag = el.tagName.toLowerCase();

    if (tag === "figure") {
      const img = el.querySelector("img");
      if (!img) return [];
      return [
        {
          type: "figure",
          id: `figure-${index}`,
          src: img.getAttribute("src") || "",
          alt: img.getAttribute("alt") || "",
          captionHtml: el.querySelector("figcaption")?.innerHTML || "",
        },
      ];
    }

    if (tag === "ul" || tag === "ol") {
      const items = [...el.querySelectorAll("li")].map((li) => li.innerHTML);
      return items.length > 0 ? [{ type: "list", id: `list-${index}`, items }] : [];
    }

    if (tag === "p") {
      if (!el.textContent.trim()) return []; // skip empty/&nbsp;-only spacer paragraphs
      // The quote (centered, red, italic) and the "call now" alert (red, bold)
      // share the same red color, so tell them apart by the quote's centering.
      const isQuote = (el.getAttribute("style") || "").includes("center") && el.querySelector("em");
      const isAlert = !isQuote && /#ff0000|red/i.test(el.querySelector("span")?.getAttribute("style") || "");
      return [{ type: isQuote ? "quote" : isAlert ? "alert" : "text", id: `p-${index}`, html: el.innerHTML }];
    }

    return [];
  });
}

function Arenda() {
  const { data: page } = useApi(() => getPageBySlug("arenda"), "arenda");
  const blocks = page ? parseArenda(page.content.rendered) : [];
  usePageMeta({ title: "Аренда" });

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
                <Link to="/arenda" title="Аренда" aria-current="page">Аренда</Link>
                <span className="ProductDetail-pagecrumbs-separator">»</span>
              </li>
            </ol>
          </nav>
        </div>
      </section>

      <section className="arenda">
        <div className="container">
          <div className="arenda-content grid grid-cols-1 gap-5">
            {blocks.map((block) => {
              if (block.type === "figure") {
                return (
                  <figure className="arenda-figure" key={block.id}>
                    <img className="arenda-image" loading="lazy" src={block.src} alt={block.alt} />
                    <figcaption className="arenda-caption" dangerouslySetInnerHTML={{ __html: block.captionHtml }} />
                  </figure>
                );
              }

              if (block.type === "list") {
                return (
                  <ul className="arenda-list grid grid-cols-1 gap-1" key={block.id}>
                    {block.items.map((html, i) => (
                      <li key={i} dangerouslySetInnerHTML={{ __html: html }} />
                    ))}
                  </ul>
                );
              }

              const className =
                block.type === "quote" ? "arenda-quote" : block.type === "alert" ? "arenda-alert" : "arenda-text";
              return <p className={className} key={block.id} dangerouslySetInnerHTML={{ __html: block.html }} />;
            })}
          </div>
        </div>
      </section>
    </>
  );
}

export default Arenda;
