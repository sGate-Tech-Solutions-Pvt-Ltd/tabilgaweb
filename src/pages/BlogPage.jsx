import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router";
import { decodeHtml, useApi } from "../api/woocommerce.js";
import {
  getPostCategories,
  getPosts,
  getRecentPosts,
  postAuthor,
  postDate,
  postImage,
  wpPath,
} from "../api/wordpress.js";
import Loader from "../components/Loader.jsx";
import { usePageMeta } from "../seo/usePageMeta.js";

/*
 * Blog pages, same URLs and layout as tabilga.kg:
 *   /charity/, /lotereya/          → BlogCategory ("Рубрика: …", 10 posts a page)
 *   /blog-search/?s=…              → BlogSearch
 *   /<post-slug>/                  → BlogPost
 * Sidebar: search, "Свежие записи", "Рубрики".
 */

const PER_PAGE = 10;

function Crumbs({ items }) {
  return (
    <section className="pagecrumbsMain">
      <div className="container">
        <nav className="ProductDetail-pagecrumbs" aria-label="breadcrumbs">
          <ol>
            <li>
              <Link to="/" title="Табылга">Табылга</Link>
              <span className="ProductDetail-pagecrumbs-separator">»</span>
            </li>
            {items.map(({ name, to }, i) => (
              <li key={i}>
                {to ? <Link to={to}>{name}</Link> : <span>{name}</span>}
                <span className="ProductDetail-pagecrumbs-separator">»</span>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </section>
  );
}

function PostMeta({ post }) {
  return (
    <div className="Blog-meta">
      <span className="Blog-author">{postAuthor(post)}</span>
      <span className="Blog-meta-sep">|</span>
      <time dateTime={post.date}>{postDate(post)}</time>
    </div>
  );
}

function PostCard({ post }) {
  const to = wpPath(post.link);
  const image = postImage(post);
  return (
    <article className="Blog-card">
      <h3 className="Blog-card-title">
        <Link to={to}>{decodeHtml(post.title.rendered)}</Link>
      </h3>
      <PostMeta post={post} />
      {image && (
        <Link to={to} className="Blog-card-image">
          <img src={image.src} alt={image.alt} loading="lazy" />
        </Link>
      )}
      <div className="Blog-excerpt" dangerouslySetInnerHTML={{ __html: post.excerpt.rendered }} />
    </article>
  );
}

function Sidebar() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const { data: recent } = useApi(getRecentPosts, "recent-posts");
  const { data: categories } = useApi(getPostCategories, "post-categories");

  const search = (event) => {
    event.preventDefault();
    if (query.trim()) navigate(`/blog-search/?s=${encodeURIComponent(query.trim())}`);
  };

  return (
    <aside className="Blog-sidebar">
      <form className="Blog-search" role="search" onSubmit={search}>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Введите поиск по ключевым словам"
          aria-label="Поиск"
        />
        <button type="submit" aria-label="Найти">
          <i className="fas fa-search" aria-hidden="true"></i>
        </button>
      </form>

      <div className="Blog-widget">
        <h2 className="Blog-widget-title">Свежие записи</h2>
        <ul>
          {(recent ?? []).map((p) => (
            <li key={p.id}>
              <Link to={wpPath(p.link)}>{decodeHtml(p.title.rendered)}</Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="Blog-widget">
        <h2 className="Blog-widget-title">Рубрики</h2>
        <ul>
          {(categories ?? []).map((c) => (
            <li key={c.id}>
              <Link to={wpPath(c.link)}>{decodeHtml(c.name)}</Link>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}

function Layout({ crumbs, title, children }) {
  return (
    <>
      <Crumbs items={crumbs} />
      <section className="Blog">
        <div className="container">
          {title && <h1 className="Blog-title">{title}</h1>}
          <div className="grid grid-cols-12 gap-x-8 gap-y-10">
            <div className="col-span-12 lg:col-span-8">{children}</div>
            <div className="col-span-12 lg:col-span-4">
              <Sidebar />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

// "Прошлые публикации" (older) / "Новые публикации" (newer), page kept in ?page=
function PostList({ query, queryKey }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const page = Math.max(1, Number(searchParams.get("page")) || 1);
  const { data, loading, error } = useApi(
    (signal) => getPosts({ ...query, page, perPage: PER_PAGE }, signal),
    `${queryKey}:p${page}`,
  );

  const goTo = (p) => {
    setSearchParams((sp) => {
      if (p > 1) sp.set("page", p);
      else sp.delete("page");
      return sp;
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (error) return <p className="homeStatus">Не удалось загрузить записи.</p>;
  if (loading && !data) return <Loader />;
  if (data.posts.length === 0) return <p className="homeStatus">Ничего не найдено.</p>;

  return (
    <>
      {data.posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
      {data.totalPages > 1 && (
        <nav className="Blog-pagination" aria-label="Навигация по записям">
          {page < data.totalPages && (
            <button type="button" onClick={() => goTo(page + 1)}>
              <i className="fas fa-angle-left" aria-hidden="true"></i> Прошлые публикации
            </button>
          )}
          {page > 1 && (
            <button type="button" className="is-newer" onClick={() => goTo(page - 1)}>
              Новые публикации <i className="fas fa-angle-right" aria-hidden="true"></i>
            </button>
          )}
        </nav>
      )}
    </>
  );
}

/** /charity/, /lotereya/ — category: { id, name, link } from getPostCategories() */
export function BlogCategory({ category }) {
  const name = decodeHtml(category.name);
  usePageMeta({ title: name });
  return (
    <Layout crumbs={[{ name: "category" }, { name, to: wpPath(category.link) }]} title={`Рубрика: ${name}`}>
      <PostList query={{ category: category.id }} queryKey={`posts:c${category.id}`} />
    </Layout>
  );
}

/** /blog-search/?s=… */
export function BlogSearch() {
  const [searchParams] = useSearchParams();
  const s = searchParams.get("s") ?? "";
  usePageMeta({ title: `Результаты поиска «${s}»` });
  return (
    <Layout crumbs={[{ name: `Результаты поиска: ${s}` }]} title={`Результаты поиска: ${s}`}>
      <PostList query={{ search: s }} queryKey={`posts:s${s}`} />
    </Layout>
  );
}

/** /<post-slug>/ — post from getPostBySlug() */
export function BlogPost({ post }) {
  const { data: categories } = useApi(getPostCategories, "post-categories");
  const category = categories?.find((c) => post.categories.includes(c.id));
  const title = decodeHtml(post.title.rendered);
  const image = postImage(post);
  usePageMeta({ title, path: wpPath(post.link), og: { title, type: "article", image: image?.src } });

  return (
    <Layout
      crumbs={[
        ...(category ? [{ name: decodeHtml(category.name), to: wpPath(category.link) }] : []),
        { name: title, to: wpPath(post.link) },
      ]}
    >
      <article className="Blog-card Blog-post">
        <h1 className="Blog-card-title">{title}</h1>
        <PostMeta post={post} />
        {image && (
          <div className="Blog-card-image">
            <img src={image.src} alt={image.alt} />
          </div>
        )}
        <div className="Blog-content" dangerouslySetInnerHTML={{ __html: post.content.rendered }} />
      </article>
    </Layout>
  );
}
