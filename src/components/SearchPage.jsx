import { Link, useParams, useSearchParams } from "react-router";
import { decodeHtml, featuredImageUrl, getMediaById, getPagesByIds, getPostsByIds, getUserById, pageInternalPath, searchSite } from "../api/wp.js";
import { decodeHtml as decodeHtmlWc, getProductsByIds, productLink, useApi } from "../api/woocommerce.js";
import Loader from "./Loader.jsx";
import { usePageMeta } from "../seo/usePageMeta.js";

const PER_PAGE = 10;

function formatDate(iso) {
  const d = new Date(iso);
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  return `${dd}/${mm}/${d.getFullYear()}`;
}

// Raw page/post HTML often has a newline or tab between every tag (Elementor's
// indentation), which textContent keeps as literal whitespace; collapsed to
// single spaces first so the character limit lands on actual words, not gaps.
function truncate(text, max = 160) {
  const trimmed = text.replace(/\s+/g, " ").trim();
  return trimmed.length > max ? `${trimmed.slice(0, max).trimEnd()}...` : trimmed;
}

function productToItem(product) {
  const image = product.images?.[0];
  return {
    kind: "product",
    key: `product-${product.id}`,
    to: productLink(product),
    title: decodeHtmlWc(product.name),
    excerpt: truncate(decodeHtml(product.description || product.short_description || "")),
    imageUrl: image?.thumbnail || image?.src || "",
  };
}

async function postToItem(post) {
  const [media, author] = await Promise.all([getMediaById(post.featured_media), getUserById(post.author)]);
  return {
    kind: "post",
    key: `post-${post.id}`,
    to: `/${post.slug}`,
    title: decodeHtml(post.title.rendered),
    excerpt: truncate(decodeHtml(post.excerpt.rendered)),
    imageUrl: featuredImageUrl(media),
    authorName: author?.name || "",
    authorSlug: author?.slug || "",
    date: post.date,
  };
}

function pageToItem(page) {
  return {
    kind: "page",
    key: `page-${page.id}`,
    to: pageInternalPath(page.slug),
    title: decodeHtml(page.title.rendered),
    excerpt: truncate(decodeHtml(page.content.rendered)),
    imageUrl: "",
  };
}

// One batch request per content type for the whole page of results, instead
// of one request per result (which, chained with each post's own media/author
// lookups, made paginating noticeably slow). Search results span three WP
// content types: blog posts, WooCommerce products, and static pages
// (Доставка, Оплата, the home page, ...).
async function resolveResults(results, signal) {
  const productIds = results.filter((r) => r.subtype === "product").map((r) => r.id);
  const pageIds = results.filter((r) => r.subtype === "page").map((r) => r.id);
  const postIds = results.filter((r) => r.subtype !== "product" && r.subtype !== "page").map((r) => r.id);

  const [products, pages, posts] = await Promise.all([
    getProductsByIds(productIds, signal).catch(() => []),
    getPagesByIds(pageIds, signal).catch(() => []),
    getPostsByIds(postIds, signal).catch(() => []),
  ]);
  const productById = new Map(products.map((p) => [p.id, p]));
  const pageById = new Map(pages.map((p) => [p.id, p]));
  const postById = new Map(posts.map((p) => [p.id, p]));

  const items = await Promise.all(
    results.map((r) => {
      if (r.subtype === "product") {
        const product = productById.get(r.id);
        return product ? productToItem(product) : null;
      }
      if (r.subtype === "page") {
        const page = pageById.get(r.id);
        return page ? pageToItem(page) : null;
      }
      const post = postById.get(r.id);
      return post ? postToItem(post) : null;
    }),
  );
  return items.filter(Boolean);
}

function SearchPage() {
  const [searchParams] = useSearchParams();
  const { page: pageParam } = useParams();
  const query = searchParams.get("s") || "";
  const page = Math.max(1, Number(pageParam) || 1);

  // Matches WP's own paginated URL shape: /page/N/?s=... (page 1 is just /?s=...).
  const pageUrl = (p) => (p > 1 ? `/page/${p}?s=${encodeURIComponent(query)}` : `/?s=${encodeURIComponent(query)}`);
  const handlePageLinkClick = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const { data, loading, error } = useApi(
    async (signal) => {
      if (!query) return { items: [], totalPages: 1 };
      const { results, totalPages } = await searchSite({ query, page, perPage: PER_PAGE, signal });
      const items = await resolveResults(results, signal);
      return { items, totalPages };
    },
    `search:${query}:${page}`,
  );
  usePageMeta({ title: `Результаты поиска «${query}»` });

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
                <span>Поиск</span>
                <span className="ProductDetail-pagecrumbs-separator">»</span>
              </li>
              <li>
                <span aria-current="page">{query}</span>
              </li>
            </ol>
          </nav>
        </div>
      </section>

      <section className="searcgPage">
        <div className="container">
          <header className="searcgPage-header">
            <h1 className="Pagetitle">
              Результаты поиска для: <span>{query}</span>
            </h1>
          </header>

          <div className="searcgPage-list grid grid-cols-1 gap-5" style={loading && data ? { opacity: 0.5 } : undefined}>
            {!query && <p>Введите запрос для поиска.</p>}
            {loading && !data && <Loader />}
            {error && <p>Не удалось выполнить поиск.</p>}
            {data && query && data.items.length === 0 && <p>По запросу «{query}» ничего не найдено.</p>}

            {data &&
              data.items.map((item) => (
                <article className="searcgPage-item grid grid-cols-1 md:grid-cols-[33.333%_66.666%] gap-y-5" key={item.key}>
                  <div className="searcgPage-media">
                    {item.imageUrl && (
                      <Link to={item.to} aria-hidden="true" tabIndex={-1}>
                        <img className="searcgPage-image" src={item.imageUrl} alt="" width="400" height="400" loading="lazy" />
                      </Link>
                    )}
                  </div>

                  <div className="searcgPage-body">
                    <header>
                      {item.kind === "post" && (
                        <div className="searcgPage-meta">
                          {item.authorSlug ? (
                            <Link to={`/author/${item.authorSlug}`}>{item.authorName}</Link>
                          ) : (
                            item.authorName
                          )}
                          <span className="searcgPage-meta-sep">|</span>
                          <time dateTime={item.date}>{formatDate(item.date)}</time>
                        </div>
                      )}
                      <h4 className="searcgPage-item-title">
                        <Link to={item.to}>{item.title}</Link>
                      </h4>
                    </header>

                    <p className="searcgPage-excerpt">{item.excerpt}</p>

                    <footer>
                      <Link to={item.to} className="searcgPage-more">Ещё</Link>
                    </footer>
                  </div>
                </article>
              ))}
          </div>

          {data && data.totalPages > 1 && (
            <nav className="searcgPage-pagination grid grid-cols-1 sm:grid-cols-2 gap-[10px]" aria-label="Записи">
              {page < data.totalPages && (
                <Link to={pageUrl(page + 1)} className="searcgPage-pagination-link" onClick={handlePageLinkClick}>
                  <i className="fas fa-angle-left" aria-hidden="true"></i> Прошлые публикации
                </Link>
              )}
              {page > 1 && (
                <Link
                  to={pageUrl(page - 1)}
                  className={
                    page < data.totalPages
                      ? "searcgPage-pagination-link justify-self-end"
                      : "searcgPage-pagination-link justify-self-end sm:col-span-2"
                  }
                  onClick={handlePageLinkClick}
                >
                  Новые публикации <i className="fas fa-angle-right" aria-hidden="true"></i>
                </Link>
              )}
            </nav>
          )}
        </div>
      </section>
    </>
  );
}

export default SearchPage;
