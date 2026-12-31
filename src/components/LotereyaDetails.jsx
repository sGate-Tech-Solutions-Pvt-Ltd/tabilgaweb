import { Link, useNavigate, useParams } from "react-router";
import { sanitizeHtml } from "../api/sanitize.js";
import {
  decodeHtml,
  featuredImageUrl,
  formatArchiveMonth,
  getAdjacentPost,
  getCategoryArchive,
  getMediaById,
  getPopularTags,
  getPostBySlug,
  getPostsByCategory,
  getTagsByIds,
  getUserById,
} from "../api/wp.js";
import { useApi } from "../api/woocommerce.js";
import Loader from "./Loader.jsx";
import { usePageMeta } from "../seo/usePageMeta.js";

const CATEGORY = "lotereya";

function formatDate(iso) {
  const d = new Date(iso);
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  return `${dd}/${mm}/${d.getFullYear()}`;
}

async function withExtras(post, signal) {
  const [media, author, tags, prev, next] = await Promise.all([
    getMediaById(post.featured_media),
    getUserById(post.author),
    getTagsByIds(post.tags),
    getAdjacentPost(CATEGORY, post.date, "older", { signal }),
    getAdjacentPost(CATEGORY, post.date, "newer", { signal }),
  ]);
  if (signal?.aborted) throw new DOMException("Aborted", "AbortError");
  return {
    post,
    imageUrl: featuredImageUrl(media),
    authorName: author?.name || "",
    authorSlug: author?.slug || "",
    tags,
    prev,
    next,
  };
}

async function withThumb(post, signal) {
  const media = await getMediaById(post.featured_media);
  if (signal?.aborted) throw new DOMException("Aborted", "AbortError");
  return { ...post, imageUrl: featuredImageUrl(media) };
}

function LotereyaDetails() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const handleSearch = (event) => {
    event.preventDefault();
    const q = new FormData(event.currentTarget).get("s")?.toString().trim();
    if (q) navigate(`/?s=${encodeURIComponent(q)}`);
  };

  const { data, loading, error } = useApi(async (signal) => {
    const post = await getPostBySlug(slug);
    return withExtras(post, signal);
  }, slug);

  const { data: recent } = useApi(async (signal) => {
    const { posts } = await getPostsByCategory(CATEGORY, { page: 1, perPage: 5, signal });
    return posts;
  }, "lotereya-details:recent");

  const { data: archive } = useApi((signal) => getCategoryArchive(CATEGORY, { signal }), "lotereya-details:archive");
  const { data: sidebarTags } = useApi((signal) => getPopularTags({ signal }), "lotereya-details:tags");

  const { data: related } = useApi(
    async (signal) => {
      const { posts } = await getPostsByCategory(CATEGORY, { page: 1, perPage: 5, signal });
      const others = posts.filter((post) => post.slug !== slug).slice(0, 4);
      return Promise.all(others.map((post) => withThumb(post, signal)));
    },
    `lotereya-details:related:${slug}`,
  );

  const title = data ? decodeHtml(data.post.title.rendered) : "";
  usePageMeta({
    title,
    path: data ? `/${slug}` : null,
    og: { title, type: "article", image: data?.imageUrl },
  });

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
                <Link to="/lotereya" title="Лотерея">Лотерея</Link>
                <span className="ProductDetail-pagecrumbs-separator">»</span>
              </li>
              {data && (
                <li>
                  <Link to={`/${slug}`} aria-current="page">{title}</Link>
                </li>
              )}
            </ol>
          </nav>
        </div>
      </section>

      <section className="LotereyaDetails">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-[30px] gap-y-10">
            <main className="lg:col-span-8">
              {loading && !data && <Loader />}
              {error && <p>Запись не найдена.</p>}

              {data && (
                <article className="LotereyaDetails-post">
                  <header className="LotereyaDetails-header">
                    <h1 className="LotereyaDetails-title">{title}</h1>
                    <div className="LotereyaDetails-meta">
                      {data.authorSlug ? (
                        <Link to={`/author/${data.authorSlug}`}>{data.authorName}</Link>
                      ) : (
                        data.authorName
                      )}
                      <span className="LotereyaDetails-meta-sep">|</span>
                      <time dateTime={data.post.date}>{formatDate(data.post.date)}</time>
                    </div>
                  </header>

                  {data.imageUrl && (
                    <figure className="LotereyaDetails-image">
                      <img src={data.imageUrl} alt="" loading="lazy" />
                    </figure>
                  )}

                  <div
                    className="LotereyaDetails-content"
                    dangerouslySetInnerHTML={{ __html: sanitizeHtml(data.post.content.rendered) }}
                  />

                  {data.tags.length > 0 && (
                    <footer className="LotereyaDetails-footer">
                      Теги:
                      {data.tags.map((tag) => (
                        <Link to={`/tag/${tag.slug}`} className="LotereyaDetails-tag" key={tag.id}>{tag.name}</Link>
                      ))}
                    </footer>
                  )}
                </article>
              )}

              {data && (
                <div className="LotereyaDetails-author">
                  <h4 className="LotereyaDetails-author-name">
                    {data.authorSlug ? (
                      <Link to={`/author/${data.authorSlug}`}>{data.authorName}</Link>
                    ) : (
                      data.authorName
                    )}
                  </h4>
                </div>
              )}

              {data && (data.prev || data.next) && (
                <nav className="LotereyaDetails-nav grid grid-cols-1 sm:grid-cols-2 gap-[30px]" aria-label="Записи">
                  {data.prev && (
                    <Link to={`/${data.prev.slug}`} className="LotereyaDetails-nav-link is-prev" rel="prev">
                      <span className="sr-only">Предыдущая</span>
                      <i className="fas fa-chevron-left" aria-hidden="true"></i>
                      <span className="LotereyaDetails-nav-text">Предыдущая</span>
                      <span className="LotereyaDetails-nav-title">{decodeHtml(data.prev.title.rendered)}</span>
                    </Link>
                  )}
                  {data.next && (
                    <Link to={`/${data.next.slug}`} className="LotereyaDetails-nav-link is-next" rel="next">
                      <span className="sr-only">Следующий</span>
                      <i className="fas fa-chevron-right" aria-hidden="true"></i>
                      <span className="LotereyaDetails-nav-text">Следующий</span>
                      <span className="LotereyaDetails-nav-title">{decodeHtml(data.next.title.rendered)}</span>
                    </Link>
                  )}
                </nav>
              )}

              {related && related.length > 0 && (
                <div className="LotereyaDetails-related">
                  <h4 className="LotereyaDetails-related-heading">Related Posts</h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-[30px] gap-y-6">
                    {related.map((post) => (
                      <div className="grid grid-cols-[120px_1fr] gap-x-5" key={post.id}>
                        {post.imageUrl && (
                          <figure className="LotereyaDetails-related-thumb">
                            <Link to={`/${post.slug}`} aria-hidden="true" tabIndex={-1}>
                              <img src={post.imageUrl} alt="" width="150" height="85" loading="lazy" />
                            </Link>
                          </figure>
                        )}
                        <div>
                          <time className="LotereyaDetails-related-date" dateTime={post.date}>{formatDate(post.date)}</time>
                          <h6 className="LotereyaDetails-related-title">
                            <Link to={`/${post.slug}`}>{decodeHtml(post.title.rendered)}</Link>
                          </h6>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </main>

            <aside className="LotereyaDetails-sidebar lg:col-span-4">
              <div className="LotereyaDetails-widget">
                <form className="LotereyaDetails-search grid grid-cols-[1fr_auto] gap-2.5" role="search" onSubmit={handleSearch}>
                  <label>
                    <span className="sr-only">Search for:</span>
                    <input type="search" className="LotereyaDetails-search-field" placeholder="Введите поиск по ключевым словам" name="s" />
                  </label>
                  <button type="submit" className="LotereyaDetails-search-button" aria-label="Поиск">
                    <i className="fas fa-search" aria-hidden="true"></i>
                  </button>
                </form>
              </div>

              <div className="LotereyaDetails-widget">
                <h4 className="LotereyaDetails-widget-title">Свежие записи</h4>
                <ul className="LotereyaDetails-links">
                  {(recent || []).map((post) => (
                    <li key={post.id}>
                      <Link to={`/${post.slug}`}>{decodeHtml(post.title.rendered)}</Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="LotereyaDetails-widget">
                <h4 className="LotereyaDetails-widget-title">Архивы</h4>
                <ul className="LotereyaDetails-links">
                  {(archive || []).map(({ ym, count }) => (
                    <li key={ym}>
                      <Link to={`/${ym.replace("-", "/")}`}>{formatArchiveMonth(ym)} ({count})</Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="LotereyaDetails-widget">
                <h4 className="LotereyaDetails-widget-title">Рубрики</h4>
                <ul className="LotereyaDetails-links">
                  <li><Link to="/charity">Благотворительность</Link></li>
                  <li className="is-current"><Link to="/lotereya">Лотерея</Link></li>
                </ul>
              </div>

              <div className="LotereyaDetails-widget">
                <h4 className="LotereyaDetails-widget-title">Теги</h4>
                <div className="LotereyaDetails-tagcloud">
                  {(sidebarTags || []).map((tag) => (
                    <Link to={`/tag/${tag.slug}`} className="LotereyaDetails-cloud-tag" key={tag.id} aria-label={`${tag.name} (${tag.count} элементов)`}>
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

export default LotereyaDetails;
