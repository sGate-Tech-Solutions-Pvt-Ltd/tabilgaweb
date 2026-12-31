import { Link, useNavigate, useParams } from "react-router";
import { sanitizeHtml } from "../api/sanitize.js";
import Slider from "react-slick";
import ClientOnly from "./ClientOnly.jsx";
import "slick-carousel/slick/slick.css";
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

const CATEGORY = "charity";

function formatDate(iso) {
  const d = new Date(iso);
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  return `${dd}/${mm}/${d.getFullYear()}`;
}

function GalleryArrow({ className, onClick, direction }) {
  const isNext = direction === "next";
  return (
    <button
      type="button"
      className={`charitydetilsa-arrow ${isNext ? "is-next" : "is-prev"} ${className?.includes("slick-disabled") ? "is-disabled" : ""}`}
      onClick={onClick}
      aria-label={isNext ? "Next slide" : "Previous slide"}
    >
      <i className={isNext ? "fas fa-chevron-right" : "fas fa-chevron-left"} aria-hidden="true"></i>
    </button>
  );
}

const gallerySettings = {
  slidesToShow: 3,
  slidesToScroll: 1,
  infinite: true,
  autoplay: true,
  autoplaySpeed: 5000,
  speed: 500,
  pauseOnHover: true,
  dots: true,
  dotsClass: "charitydetilsa-dots",
  prevArrow: <GalleryArrow direction="prev" />,
  nextArrow: <GalleryArrow direction="next" />,
  responsive: [{ breakpoint: 640, settings: { slidesToShow: 2 } }],
};

// This post type is still an Elementor page (heading/video/text-editor/
// image-carousel/divider widgets), unlike Lotereya's plain post bodies, so
// it needs its own widget-by-widget parse into the site's own
// charitydetilsa-* classes, same approach as Dostavka/Arenda.
function parseCharityContent(html) {
  const sanitized = sanitizeHtml(html, {
    USE_PROFILES: { html: true },
    ADD_TAGS: ["iframe"],
    ADD_ATTR: ["allow", "allowfullscreen", "frameborder", "scrolling", "src", "title"],
  });
  const doc = new DOMParser().parseFromString(sanitized, "text/html");
  const widgets = doc.querySelectorAll(".elementor-widget[data-widget_type]");
  const blocks = [];
  let lastWasDonateHeading = false;

  widgets.forEach((widget, index) => {
    const type = widget.getAttribute("data-widget_type") || "";
    const container = widget.querySelector(".elementor-widget-container");
    if (!container) return;

    if (type.startsWith("heading")) {
      const heading = container.querySelector("h1, h2, h3, h4, h5, h6");
      if (!heading) return;
      const isDark = heading.innerHTML.includes("👇");
      blocks.push({ type: "heading", id: `w-${index}`, tag: heading.tagName.toLowerCase(), html: heading.innerHTML, isDark });
      lastWasDonateHeading = isDark;
    } else if (type.startsWith("video")) {
      const iframe = container.querySelector("iframe");
      if (!iframe) return;
      blocks.push({ type: "video", id: `w-${index}`, src: iframe.getAttribute("src") || "" });
      lastWasDonateHeading = false;
    } else if (type.startsWith("text-editor")) {
      const editor = container.querySelector(".elementor-text-editor") || container;
      blocks.push({ type: lastWasDonateHeading ? "donate" : "text", id: `w-${index}`, html: editor.innerHTML });
      lastWasDonateHeading = false;
    } else if (type.startsWith("image-carousel") || type.startsWith("gallery")) {
      const images = [...container.querySelectorAll("img")].map((img) => ({
        src: img.getAttribute("src") || "",
        alt: img.getAttribute("alt") || "",
      }));
      if (images.length > 0) blocks.push({ type: "gallery", id: `w-${index}`, images });
      lastWasDonateHeading = false;
    } else if (type.startsWith("divider")) {
      blocks.push({ type: "divider", id: `w-${index}` });
      lastWasDonateHeading = false;
    }
  });

  return blocks;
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
    blocks: parseCharityContent(post.content.rendered),
  };
}

async function withThumb(post, signal) {
  const media = await getMediaById(post.featured_media);
  if (signal?.aborted) throw new DOMException("Aborted", "AbortError");
  return { ...post, imageUrl: featuredImageUrl(media) };
}

function CharityDetails() {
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
  }, "charity-details:recent");

  const { data: archive } = useApi((signal) => getCategoryArchive(CATEGORY, { signal }), "charity-details:archive");
  const { data: sidebarTags } = useApi((signal) => getPopularTags({ signal }), "charity-details:tags");

  const { data: related } = useApi(
    async (signal) => {
      const { posts } = await getPostsByCategory(CATEGORY, { page: 1, perPage: 5, signal });
      const others = posts.filter((post) => post.slug !== slug).slice(0, 4);
      return Promise.all(others.map((post) => withThumb(post, signal)));
    },
    `charity-details:related:${slug}`,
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
                <Link to="/charity" title="Благотворительность">Благотворительность</Link>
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

      <section className="charity">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-[30px] gap-y-10">
            <main className="lg:col-span-8">
              {loading && !data && <Loader />}
              {error && <p>Запись не найдена.</p>}

              {data && (
                <article className="charitydetilsa-post">
                  <header className="charitydetilsa-header">
                    <h1 className="charitydetilsa-title">{title}</h1>
                    <div className="charitydetilsa-meta">
                      {data.authorSlug ? (
                        <Link to={`/author/${data.authorSlug}`}>{data.authorName}</Link>
                      ) : (
                        data.authorName
                      )}
                      <span className="charitydetilsa-meta-sep">|</span>
                      <time dateTime={data.post.date}>{formatDate(data.post.date)}</time>
                    </div>
                  </header>

                  <div className="charitydetilsa-content grid grid-cols-1 gap-5">
                    {data.blocks.map((block) => {
                      if (block.type === "heading") {
                        const Tag = block.tag;
                        const className =
                          block.tag === "h3" ? "charitydetilsa-lead" : block.isDark ? "charitydetilsa-heading is-dark" : "charitydetilsa-heading";
                        return <Tag key={block.id} className={className} dangerouslySetInnerHTML={{ __html: block.html }} />;
                      }
                      if (block.type === "video") {
                        return (
                          <div className="charitydetilsa-video" key={block.id}>
                            <iframe src={block.src} title="youtube Видеоплеер" allowFullScreen></iframe>
                          </div>
                        );
                      }
                      if (block.type === "text") {
                        return <div className="charitydetilsa-text" key={block.id} dangerouslySetInnerHTML={{ __html: block.html }} />;
                      }
                      if (block.type === "donate") {
                        return (
                          <div className="charitydetilsa-text charitydetilsa-donate" key={block.id} dangerouslySetInnerHTML={{ __html: block.html }} />
                        );
                      }
                      if (block.type === "gallery") {
                        const slides = block.images.map((image, i) => (
                          <figure key={i} className="charitydetilsa-slide">
                            <img src={image.src} alt={image.alt} loading="lazy" />
                          </figure>
                        ));
                        return (
                          <div className="charitydetilsa-gallery" key={block.id}>
                            {/* Plain figures for SSR and the client's pre-hydrate render — see ClientOnly.jsx. */}
                            <ClientOnly fallback={<>{slides}</>}>
                              <Slider {...gallerySettings}>{slides}</Slider>
                            </ClientOnly>
                          </div>
                        );
                      }
                      if (block.type === "divider") {
                        return <hr className="charitydetilsa-divider" key={block.id} />;
                      }
                      return null;
                    })}
                  </div>

                  {data.tags.length > 0 && (
                    <footer className="charitydetilsa-footer">
                      Теги:
                      {data.tags.map((tag) => (
                        <Link to={`/tag/${tag.slug}`} className="charitydetilsa-tag" key={tag.id}>{tag.name}</Link>
                      ))}
                    </footer>
                  )}
                </article>
              )}

              {data && (
                <div className="charitydetilsa-author">
                  <h4 className="charitydetilsa-author-name">
                    {data.authorSlug ? (
                      <Link to={`/author/${data.authorSlug}`}>{data.authorName}</Link>
                    ) : (
                      data.authorName
                    )}
                  </h4>
                </div>
              )}

              {data && (data.prev || data.next) && (
                <nav className="charitydetilsa-nav grid grid-cols-1 sm:grid-cols-2 gap-[30px]" aria-label="Записи">
                  {data.prev && (
                    <Link to={`/${data.prev.slug}`} className="charitydetilsa-nav-link is-prev" rel="prev">
                      <span className="sr-only">Предыдущая</span>
                      <i className="fas fa-chevron-left" aria-hidden="true"></i>
                      <span className="charitydetilsa-nav-text">Предыдущая</span>
                      <span className="charitydetilsa-nav-title">{decodeHtml(data.prev.title.rendered)}</span>
                    </Link>
                  )}
                  {data.next && (
                    <Link to={`/${data.next.slug}`} className="charitydetilsa-nav-link is-next" rel="next">
                      <span className="sr-only">Следующий</span>
                      <i className="fas fa-chevron-right" aria-hidden="true"></i>
                      <span className="charitydetilsa-nav-text">Следующий</span>
                      <span className="charitydetilsa-nav-title">{decodeHtml(data.next.title.rendered)}</span>
                    </Link>
                  )}
                </nav>
              )}

              {related && related.length > 0 && (
                <section className="charitydetilsa-related">
                  <h4 className="charitydetilsa-related-heading">Related Posts</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-[30px] gap-y-[13px]">
                    {related.map((post) => (
                      <div className="charitydetilsa-related-item grid grid-cols-[120px_1fr] gap-x-5" key={post.id}>
                        {post.imageUrl && (
                          <Link to={`/${post.slug}`} className="charitydetilsa-related-thumb" aria-hidden="true" tabIndex={-1}>
                            <img src={post.imageUrl} alt="" width="150" height="85" loading="lazy" />
                          </Link>
                        )}
                        <div>
                          <time className="charitydetilsa-related-date" dateTime={post.date}>{formatDate(post.date)}</time>
                          <h6 className="charitydetilsa-related-title">
                            <Link to={`/${post.slug}`}>{decodeHtml(post.title.rendered)}</Link>
                          </h6>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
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
                  <li className="is-current"><Link to="/charity">Благотворительность</Link></li>
                  <li><Link to="/lotereya">Лотерея</Link></li>
                </ul>
              </div>

              <div className="charity-widget">
                <h4 className="charity-widget-title">Теги</h4>
                <div className="charity-tagcloud">
                  {(sidebarTags || []).map((tag) => (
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

export default CharityDetails;
