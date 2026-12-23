import { Link, useNavigate, useSearchParams } from "react-router";
import {
  decodeHtml,
  featuredImageUrl,
  formatArchiveMonth,
  getCategoryArchive,
  getMediaById,
  getPopularTags,
  getPostsByCategory,
  getUserById,
} from "../api/wp.js";
import { useApi } from "../api/woocommerce.js";

const PER_PAGE = 10;

function formatDate(iso) {
  const d = new Date(iso);
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  return `${dd}/${mm}/${d.getFullYear()}`;
}

// Posts carry only `featured_media`/`author` ids — `_embed` 500s on this
// site, so each post's image and author name are fetched separately here.
async function withExtras(posts, signal) {
  return Promise.all(
    posts.map(async (post) => {
      const [media, author] = await Promise.all([getMediaById(post.featured_media), getUserById(post.author)]);
      if (signal?.aborted) throw new DOMException("Aborted", "AbortError");
      return { ...post, imageUrl: featuredImageUrl(media), authorName: author?.name || "", authorSlug: author?.slug || "" };
    }),
  );
}

function Lotereya() {
  const navigate = useNavigate();
  const handleSearch = (event) => {
    event.preventDefault();
    const q = new FormData(event.currentTarget).get("s")?.toString().trim();
    if (q) navigate(`/?s=${encodeURIComponent(q)}`);
  };
  const [searchParams] = useSearchParams();
  const page = Math.max(1, Number(searchParams.get("page")) || 1);

  const pageUrl = (p) => {
    const next = new URLSearchParams(searchParams);
    if (p > 1) next.set("page", p);
    else next.delete("page");
    const qs = next.toString();
    return qs ? `?${qs}` : "";
  };
  const handlePageLinkClick = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const { data, loading, error } = useApi(
    async (signal) => {
      const { posts, totalPages } = await getPostsByCategory("lotereya", { page, perPage: PER_PAGE, signal });
      return { posts: await withExtras(posts, signal), totalPages };
    },
    `lotereya:${page}`,
  );

  const { data: recent } = useApi(
    async (signal) => {
      const { posts } = await getPostsByCategory("lotereya", { page: 1, perPage: 5, signal });
      return posts;
    },
    "lotereya:recent",
  );

  const { data: archive } = useApi((signal) => getCategoryArchive("lotereya", { signal }), "lotereya:archive");
  const { data: tags } = useApi((signal) => getPopularTags({ signal }), "lotereya:tags");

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
                <Link to="/Lotereya" title="Лотерея" aria-current="page">Лотерея</Link>
                <span className="ProductDetail-pagecrumbs-separator">»</span>
              </li>
            </ol>
          </nav>
        </div>
      </section>

      <section className="charity">
        <div className="container">
          <header className="charity-header">
            <h1 className="charity-heading">Лотерея</h1>
          </header>

          <div className="charity-banners flex justify-center gap-[30px]">
            <a className="charity-banner" href="https://www.tabilga.kg/itogi-provedennoj-loterei-ijun-2024/">
              <img src="https://www.tabilga.kg/wp-content/uploads/2024/10/lottery-icon-1.png" alt="Итоги проведенной лотереи, июнь 2024" loading="lazy" />
            </a>
            <a className="charity-banner" href="https://www.tabilga.kg/itogi-provedennoj-loterei-lotereja-2024-2/">
              <img src="https://www.tabilga.kg/wp-content/uploads/2024/10/lottery-icon-2.png" alt="Итоги проведенной лотереи 2024" loading="lazy" />
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-[30px] gap-y-10">
            <main className="lg:col-span-8">
              {loading && !data && <p>Загрузка...</p>}
              {error && <p>Не удалось загрузить записи.</p>}

              {data && (
                <>
                  <div className="charity-posts grid grid-cols-1">
                    {data.posts.map((post) => {
                      const title = decodeHtml(post.title.rendered);
                      const excerpt = decodeHtml(post.excerpt.rendered);
                      const to = `/${post.slug}`;
                      return (
                        <article className="charity-post" key={post.id}>
                          <header>
                            <h3 className="charity-post-title">
                              <Link to={to}>{title}</Link>
                            </h3>
                            <div className="charity-meta">
                              {post.authorSlug ? (
                                <Link to={`/author/${post.authorSlug}`}>{post.authorName}</Link>
                              ) : (
                                post.authorName
                              )}
                              <span className="charity-meta-sep">|</span>
                              <time dateTime={post.date}>{formatDate(post.date)}</time>
                            </div>
                          </header>

                          {post.imageUrl && (
                            <figure className="charity-thumb">
                              <Link to={to} aria-hidden="true" tabIndex={-1}>
                                <img src={post.imageUrl} alt="" width="1170" height="650" loading="lazy" />
                              </Link>
                            </figure>
                          )}

                          <p className="charity-excerpt">{excerpt}</p>

                          <footer className="charity-post-footer">
                            <Link to={to} className="charity-more">Подробнее</Link>
                          </footer>
                        </article>
                      );
                    })}
                  </div>

                  <nav className="charity-pagination grid grid-cols-1 sm:grid-cols-2 gap-[10px]" aria-label="Записи">
                    {page < data.totalPages && (
                      <Link to={pageUrl(page + 1)} className="charity-pagination-link" onClick={handlePageLinkClick}>
                        <i className="fas fa-angle-left" aria-hidden="true"></i> Прошлые публикации
                      </Link>
                    )}
                    {page > 1 && (
                      <Link
                        to={pageUrl(page - 1)}
                        className={
                          page < data.totalPages
                            ? "charity-pagination-link justify-self-end"
                            : "charity-pagination-link justify-self-end sm:col-span-2"
                        }
                        onClick={handlePageLinkClick}
                      >
                        Новые публикации <i className="fas fa-angle-right" aria-hidden="true"></i>
                      </Link>
                    )}
                  </nav>
                </>
              )}
            </main>

            <aside className="charity-sidebar lg:col-span-4">
              <div className="charity-widget">
                <form className="charity-search grid grid-cols-[1fr_auto] gap-2.5" role="search" onSubmit={handleSearch}>
                  <label>
                    <span className="sr-only">Search for:</span>
                    <input type="search" className="charity-search-field" placeholder="Введите поиск по ключевым словам" name="s" />
                  </label>
                  <button type="submit" className="charity-search-button" aria-label="Поиск">
                    <i className="fas fa-search" aria-hidden="true"></i>
                  </button>
                </form>
              </div>

              <div className="charity-widget">
                <h4 className="charity-widget-title">Свежие записи</h4>
                <ul className="charity-links">
                  {(recent || []).map((post) => (
                    <li key={post.id}>
                      <Link to={`/${post.slug}`}>{decodeHtml(post.title.rendered)}</Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="charity-widget">
                <h4 className="charity-widget-title">Архивы</h4>
                <ul className="charity-links">
                  {(archive || []).map(({ ym, count }) => (
                    <li key={ym}>
                      <Link to={`/${ym.replace("-", "/")}`}>{formatArchiveMonth(ym)} ({count})</Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="charity-widget">
                <h4 className="charity-widget-title">Рубрики</h4>
                <ul className="charity-links">
                  <li><Link to="/Charity">Благотворительность</Link></li>
                  <li className="is-current"><Link to="/Lotereya" aria-current="page">Лотерея</Link></li>
                </ul>
              </div>

              <div className="charity-widget">
                <h4 className="charity-widget-title">Теги</h4>
                <div className="charity-tagcloud">
                  {(tags || []).map((tag) => (
                    <Link to={`/tag/${tag.slug}`} className="charity-tag" key={tag.id} aria-label={`${tag.name} (${tag.count} элементов)`}>
                      {tag.name}
                    </Link>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}

export default Lotereya;
