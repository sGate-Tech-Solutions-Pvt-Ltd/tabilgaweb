import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useParams, useSearchParams } from "react-router";
import {
  categoryChildren,
  categoryLink,
  categoryTrail,
  decodeHtml,
  findCategoryByPath,
  fromMinor,
  getAllTags,
  getProductsPage,
  priceHtml,
  productBadge,
  productLink,
  tagPageLink,
  toMinor,
  useApi,
  useCategories,
} from "../api/woocommerce.js";
import ProductDetails from "../cart/ProductDetails.jsx";
import { useCart } from "../cart/CartContext.jsx";
import {
  BRAND_LOGOS,
  CATEGORY_PLACEHOLDER,
  HIDE_SUBCATEGORIES,
  SUBCATEGORY_ORDER,
  shopParentFor,
} from "../api/catalogConfig.js";
import { loadSidebarFilters } from "../api/sidebarFilters.js";
import { getPostBySlug, getPostCategories, productExists } from "../api/wordpress.js";
import { BlogCategory, BlogPost } from "./BlogPage.jsx";

const PER_PAGE = 16;

const SORTS = {
  date: { orderby: "date", order: "desc", label: "Свежие объявления" },
  price: { orderby: "price", order: "asc", label: "По цене (сначала дешевле)" },
  "price-desc": { orderby: "price", order: "desc", label: "По цене (сначала дорогие)" },
  popularity: { orderby: "popularity", order: "desc", label: "По популярности" },
};

// position in a hand-set order; ids not in it go last
const rank = (order, id) => (order.includes(id) ? order.indexOf(id) : order.length);

// Latin names first, then Cyrillic; numbers in natural order
const byName = (a, b) =>
  decodeHtml(a.name).localeCompare(decodeHtml(b.name), "en", { numeric: true });

/* ---------- data: filters for one category ---------- */

const STOCK_LABELS = {
  instock: "В наличии",
  outofstock: "Нет в наличии",
  onbackorder: "Под заказ",
};

// Sidebar filters, stock counts and price range for this category (or tag);
// see loadSidebarFilters.
function useCategoryFilters(category, tag) {
  const categoryId = category?.id;
  const tagId = tag?.id;
  const key = categoryId ? `filters:c${categoryId}` : tagId ? `filters:t${tagId}` : null;

  const { data, loading } = useApi(
    async (signal) => {
      const {
        groups,
        priceRange: range,
        stockStatusCounts,
      } = await loadSidebarFilters({ categoryId, tagId }, signal);
      const unit = range?.currency_minor_unit ?? 2;
      const price = range
        ? {
            min: Math.floor(fromMinor(range.min_price, unit)),
            max: Math.ceil(fromMinor(range.max_price, unit)),
            unit,
            symbol: range.currency_symbol || "сом",
          }
        : null;

      const stock = stockStatusCounts
        .map((s) => ({ status: s.status, count: Number(s.count) }))
        .filter((s) => s.count > 0);

      return { groups, price, stock };
    },
    key,
  );

  return {
    groups: data?.groups ?? [],
    price: data?.price ?? null,
    stock: data?.stock ?? [],
    loading,
  };
}

/* ---------- UI pieces ---------- */

// items: [{ key, name, to }]
function Breadcrumbs({ items }) {
  return (
    <section className="pagecrumbsMain">
      <div className="container">
        <nav className="ProductDetail-pagecrumbs" aria-label="breadcrumbs">
          <ol>
            <li>
              <Link to="/" title="Табылга">Табылга</Link>
              <span className="ProductDetail-pagecrumbs-separator">»</span>
            </li>
            {items.map(({ key, name, to }, i) => {
              const isLast = i === items.length - 1;
              return (
                <li key={key}>
                  <Link to={to} title={name} aria-current={isLast ? "page" : undefined}>
                    {name}
                  </Link>
                  <span className="ProductDetail-pagecrumbs-separator">»</span>
                </li>
              );
            })}
          </ol>
        </nav>
      </div>
    </section>
  );
}

function ProductItem({ product }) {
  const name = decodeHtml(product.name);
  const [first, second] = product.images;
  const badge = productBadge(product);
  const to = productLink(product);
  const { addItem } = useCart();

  return (
    <li className="Refrigerators-item">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[28%_44.7%_27.3%]">
        <div>
          <Link to={to} className="Refrigerators-thumb">
            {first && <img src={first.thumbnail || first.src} alt={first.alt || name} loading="lazy" />}
            {second && (
              <img src={second.thumbnail || second.src} alt="" aria-hidden="true" loading="lazy" />
            )}
          </Link>
        </div>
        <div className="md:col-span-2 md:row-start-2 lg:col-span-1 lg:col-start-2 lg:row-start-1">
          <div className="Refrigerators-info">
            <ul className="Refrigerators-cats">
              {product.categories.map((c, i) => (
                <li key={c.id}>
                  <Link to={categoryLink(c)}>{decodeHtml(c.name)}</Link>
                  {i < product.categories.length - 1 && <span>,&nbsp;</span>}
                </li>
              ))}
            </ul>
            <h5 className="Refrigerators-name">
              <Link to={to}>{name}</Link>
            </h5>
          </div>
        </div>
        <div className="md:col-start-2 md:row-start-1 lg:col-start-3">
          <div className="Refrigerators-buy">
            {badge && <span className="Refrigerators-badge">{badge}</span>}
            <div
              className="Refrigerators-price-tag"
              dangerouslySetInnerHTML={{ __html: priceHtml(product) }}
            />
            <Link to="/checkout" className="Refrigerators-cart" onClick={() => addItem(product)}>
              <i className="fas fa-shopping-cart"></i>
              Купить
            </Link>
          </div>
        </div>
      </div>
    </li>
  );
}

// As on tabilga.kg: 1 2 3 4 … 323 324 325 Next
// END_SIZE pages at each end, MID_SIZE pages on each side of the current one.
const END_SIZE = 3;
const MID_SIZE = 3;

function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;

  const pages = [];
  for (let p = 1; p <= totalPages; p++) {
    const atEnds = p <= END_SIZE || p > totalPages - END_SIZE;
    const nearCurrent = Math.abs(p - page) <= MID_SIZE;
    if (atEnds || nearCurrent) pages.push(p);
    else if (pages[pages.length - 1] !== "…") pages.push("…");
  }

  return (
    <nav className="Refrigerators-pagination" aria-label="Pagination">
      {page > 1 && (
        <button type="button" className="Refrigerators-page is-next" onClick={() => onChange(page - 1)}>
          <i className="fas fa-angle-left"></i>
          Prev
        </button>
      )}
      {pages.map((p, i) =>
        p === "…" ? (
          <span key={`dots-${i}`} className="Refrigerators-page is-dots">…</span>
        ) : p === page ? (
          <span key={p} className="Refrigerators-page is-current" aria-current="page">{p}</span>
        ) : (
          <button key={p} type="button" className="Refrigerators-page" onClick={() => onChange(p)}>
            {p}
          </button>
        ),
      )}
      {page < totalPages && (
        <button type="button" className="Refrigerators-page is-next" onClick={() => onChange(page + 1)}>
          Next
          <i className="fas fa-angle-right"></i>
        </button>
      )}
    </nav>
  );
}

function FilterGroup({ id, title, closed, onToggle, children }) {
  return (
    <div className="Refrigerators-filter-group">
      <button type="button" className="Refrigerators-filter-title" onClick={() => onToggle(id)}>
        <span>{title}</span>
        <i className={closed ? "fas fa-plus" : "fas fa-minus"}></i>
      </button>
      {!closed && children}
    </div>
  );
}

/* ---------- page ---------- */

// Either categoryId (/products?category=ID) or tagId (/products?tag=ID).
function CategoryView({ categoryId, tagId }) {
  const categories = useCategories();
  const category = categoryId ? categories?.find((c) => c.id === categoryId) ?? null : null;
  const { data: tags } = useApi(getAllTags, tagId ? "tags" : null);
  const tag = tagId ? tags?.find((t) => t.id === tagId) ?? null : null;

  const crumbs = useMemo(() => {
    if (tag) return [{ key: `t${tag.id}`, name: decodeHtml(tag.name), to: tagPageLink(tag) }];
    return categoryTrail(categories, category).map((c) => ({
      key: c.id,
      name: decodeHtml(c.name),
      to: categoryLink(c),
    }));
  }, [categories, category, tag]);

  const {
    groups,
    price,
    stock,
    loading: filtersLoading,
  } = useCategoryFilters(category, tag);

  // As on tabilga.kg:
  // - hand-made brand logo strip next to the sort box (fridges, TVs, ...)
  // - sub-category tiles everywhere except HIDE_SUBCATEGORIES
  //   (empty sub-categories are left out, as WooCommerce does)
  // Sub-categories: same data as /products/categories?parent=ID, but the API
  // ignores ?parent=, so we filter the full list here.
  const brands = BRAND_LOGOS[categoryId] ?? [];
  const order = SUBCATEGORY_ORDER[categoryId];
  const tileChildren = HIDE_SUBCATEGORIES.includes(categoryId)
    ? []
    : categoryChildren(categories, categoryId)
        .filter((c) => c.count > 0)
        .sort((a, b) => (order ? rank(order, a.id) - rank(order, b.id) : 0));

  // shop list in the sidebar ("Магазины")
  const shops = category
    ? categoryChildren(categories, shopParentFor(categories, category)).sort(byName)
    : [];

  const [closed, setClosed] = useState({ shops: true });
  const [sort, setSort] = useState("date");

  // page lives in the URL (?page=2) so links and the back button keep it
  const [searchParams, setSearchParams] = useSearchParams();
  const page = Math.max(1, Number(searchParams.get("page")) || 1);
  const setPage = (p) =>
    setSearchParams((sp) => {
      if (p > 1) sp.set("page", p);
      else sp.delete("page");
      return sp;
    });

  // Draft = what the sidebar shows; applied = what the product request uses ("Фильтр" button).
  const [draftTerms, setDraftTerms] = useState({}); // { taxonomy: Set(termId) }
  const [draftPrice, setDraftPrice] = useState(null); // [min, max] in сом
  const [draftStock, setDraftStock] = useState(new Set()); // "instock", ...
  const [applied, setApplied] = useState({ terms: {}, price: null, stock: [] });

  useEffect(() => {
    if (price) setDraftPrice([price.min, price.max]);
  }, [price]);

  const productParams = {
    ...(categoryId ? { category: categoryId } : { tag: tagId }),
    page,
    per_page: PER_PAGE,
    orderby: SORTS[sort].orderby,
    order: SORTS[sort].order,
    ...(applied.price && {
      min_price: toMinor(applied.price[0], price?.unit),
      max_price: toMinor(applied.price[1], price?.unit),
    }),
    attributes: Object.entries(applied.terms)
      .filter(([, ids]) => ids.length > 0)
      .map(([attribute, ids]) => ({ attribute, term_id: ids, operator: "in" })),
    stock_status: applied.stock, // e.g. ["instock"]
  };
  const productsKey = JSON.stringify(productParams);
  const { data, loading, error } = useApi(
    (signal) => getProductsPage(productParams, signal),
    productsKey,
  );

  const toggleGroup = (name) => setClosed((c) => ({ ...c, [name]: !c[name] }));

  const toggleTerm = (taxonomy, termId) => {
    setDraftTerms((current) => {
      const set = new Set(current[taxonomy]);
      set.has(termId) ? set.delete(termId) : set.add(termId);
      return { ...current, [taxonomy]: set };
    });
  };

  const applyFilters = (event) => {
    event.preventDefault();
    const terms = Object.fromEntries(
      Object.entries(draftTerms).map(([taxonomy, set]) => [taxonomy, [...set]]),
    );
    const priceChanged =
      draftPrice && price && (draftPrice[0] > price.min || draftPrice[1] < price.max);
    setApplied({
      terms,
      price: priceChanged ? draftPrice : null,
      stock: [...draftStock],
    });
    setPage(1);
  };

  const toggleStock = (status) => {
    setDraftStock((current) => {
      const set = new Set(current);
      set.has(status) ? set.delete(status) : set.add(status);
      return set;
    });
  };

  const changePage = (p) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const notFound = categoryId ? categories && !category : tags && !tag;
  if (notFound) {
    return (
      <div className="container">
        <p className="homeStatus">{categoryId ? "Категория не найдена." : "Тег не найден."}</p>
      </div>
    );
  }

  const title = category ? decodeHtml(category.name) : tag ? decodeHtml(tag.name) : "";
  const priceStep = price ? Math.max(1, Math.round((price.max - price.min) / 200)) : 1;

  return (
    <>
      <Breadcrumbs items={crumbs} />

      <section className="Refrigerators">
        <div className="container">
          <h1 className="Refrigerators-title">{title}</h1>

          <div className="grid grid-cols-12">
            <div className="col-span-12 md:col-span-9 md:col-start-4 md:row-start-1">
              <div className="Refrigerators-content">
                <div className="Refrigerators-toolbar">
                  {/* brand logos (sub-categories with an image), sort box in the last slot */}
                  <div className="grid grid-cols-3 md:grid-cols-5">
                    {brands.map((b) => (
                      <div key={b.key ?? b.to}>
                        <Link to={b.to} className="Refrigerators-brand" title={b.name}>
                          <img src={b.logo} alt={b.name} />
                        </Link>
                      </div>
                    ))}
                    <div className="col-span-3 md:col-span-2 md:col-start-4">
                      <div className="Refrigerators-sort">
                        <select
                          aria-label="Сортировка"
                          value={sort}
                          onChange={(e) => {
                            setSort(e.target.value);
                            setPage(1);
                          }}
                        >
                          {Object.entries(SORTS).map(([value, s]) => (
                            <option key={value} value={value}>{s.label}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* sub-category tiles (as on tabilga.kg/mebel/) */}
                  {tileChildren.length > 0 && (
                    <ul className="Refrigerators-subcat-grid">
                      {tileChildren.map((c) => (
                        <li key={c.id}>
                          <Link to={categoryLink(c)}>
                            <img
                              src={c.image ? c.image.thumbnail || c.image.src : CATEGORY_PLACEHOLDER}
                              alt={c.image?.alt || decodeHtml(c.name)}
                              width="100"
                              height="100"
                              loading="lazy"
                            />
                            <span>
                              {decodeHtml(c.name)}
                              <strong>({c.count})</strong>
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {loading && <p className="homeStatus">Загрузка...</p>}
                {error && <p className="homeStatus">Не удалось загрузить товары.</p>}
                {data && !loading && data.products.length === 0 && (
                  <p className="homeStatus">Товары не найдены.</p>
                )}

                {data && !loading && data.products.length > 0 && (
                  <ul className="Refrigerators-list">
                    {data.products.map((product) => (
                      <ProductItem key={product.id} product={product} />
                    ))}
                  </ul>
                )}

                {data && <Pagination page={page} totalPages={data.totalPages} onChange={changePage} />}
              </div>
            </div>

            <div className="col-span-12 md:col-span-3 md:col-start-1 md:row-start-1">
              <aside className="Refrigerators-sidebar">
                <form className="Refrigerators-filter" onSubmit={applyFilters}>
                  {price && draftPrice && (
                    <FilterGroup id="price" title="Цена" closed={closed.price} onToggle={toggleGroup}>
                      <div className="Refrigerators-price">
                        <div className="Refrigerators-price-track">
                          <span
                            className="Refrigerators-price-range"
                            style={{
                              left: ((draftPrice[0] - price.min) / (price.max - price.min || 1)) * 100 + "%",
                              right: 100 - ((draftPrice[1] - price.min) / (price.max - price.min || 1)) * 100 + "%",
                            }}
                          ></span>
                          <input
                            type="range"
                            min={price.min}
                            max={price.max}
                            step={priceStep}
                            value={draftPrice[0]}
                            onChange={(e) =>
                              setDraftPrice(([, max]) => [Math.min(Number(e.target.value), max - priceStep), max])
                            }
                            aria-label="Минимальная цена"
                          />
                          <input
                            type="range"
                            min={price.min}
                            max={price.max}
                            step={priceStep}
                            value={draftPrice[1]}
                            onChange={(e) =>
                              setDraftPrice(([min]) => [min, Math.max(Number(e.target.value), min + priceStep)])
                            }
                            aria-label="Максимальная цена"
                          />
                        </div>
                        <div className="Refrigerators-price-values">
                          <span>{price.symbol}</span>
                          <span>{draftPrice[0]}</span>
                          <span className="Refrigerators-price-dash">-</span>
                          <span>{draftPrice[1]}</span>
                        </div>
                      </div>
                    </FilterGroup>
                  )}

                  {stock.length > 0 && (
                    <FilterGroup id="stock" title="Наличие" closed={closed.stock} onToggle={toggleGroup}>
                      <ul className="Refrigerators-filter-list">
                        {stock.map((s) => (
                          <li key={s.status}>
                            <label>
                              <input
                                type="checkbox"
                                checked={draftStock.has(s.status)}
                                onChange={() => toggleStock(s.status)}
                              />
                              <span>{STOCK_LABELS[s.status] ?? s.status} ({s.count})</span>
                            </label>
                          </li>
                        ))}
                      </ul>
                    </FilterGroup>
                  )}

                  {filtersLoading && <p className="homeStatus">Загрузка фильтров...</p>}

                  {groups.map(({ attribute, label, terms }) => (
                    <FilterGroup
                      key={attribute.id}
                      id={attribute.taxonomy}
                      title={label}
                      closed={closed[attribute.taxonomy]}
                      onToggle={toggleGroup}
                    >
                      <ul className="Refrigerators-filter-list">
                        {terms.map((term) => (
                          <li key={term.id}>
                            <label>
                              <input
                                type="checkbox"
                                checked={draftTerms[attribute.taxonomy]?.has(term.id) ?? false}
                                onChange={() => toggleTerm(attribute.taxonomy, term.id)}
                              />
                              <span>{decodeHtml(term.name)} ({term.count})</span>
                            </label>
                          </li>
                        ))}
                      </ul>
                    </FilterGroup>
                  ))}

                  {shops.length > 0 && (
                    <FilterGroup id="shops" title="Магазины" closed={closed.shops} onToggle={toggleGroup}>
                      <ul className="Refrigerators-filter-list">
                        {shops.map((shop) => (
                          <li key={shop.id}>
                            <Link to={categoryLink(shop)}>
                              {decodeHtml(shop.name)} ({shop.count})
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </FilterGroup>
                  )}

                  <button type="submit" className="Refrigerators-filter-button">Фильтр</button>
                </form>
              </aside>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

/*
 * /category/:id    → /products?category=ID
 * /product-tag/:id → /products?tag=ID   (type="tag")
 * Or pass `id` directly, e.g. <CategoryPage id={52} />.
 * Keyed by id so all filter/page state resets when switching.
 */
function CategoryPage({ id, type = "category" }) {
  const params = useParams();
  const numericId = Number(id ?? params.id);
  return type === "tag" ? (
    <CategoryView key={`t${numericId}`} tagId={numericId} />
  ) : (
    <CategoryView key={`c${numericId}`} categoryId={numericId} />
  );
}

const Status = ({ children }) => (
  <div className="container">
    <p className="homeStatus">{children}</p>
  </div>
);

// One-segment URL that is not a category: a product or a blog post,
// both /<slug>/ on tabilga.kg. Products win, as there are far more of them.
function SlugPage({ slug }) {
  const { data, loading } = useApi(
    async (signal) => {
      const [isProduct, post] = await Promise.all([
        productExists(slug, signal),
        getPostBySlug(slug, signal),
      ]);
      return { isProduct, post };
    },
    `slug:${slug}`,
  );

  if (loading && !data) return <Status>Загрузка...</Status>;
  if (data && !data.isProduct && data.post) return <BlogPost post={data.post} />;
  return <ProductDetails slug={slug} />; // also shows "Товар не найден."
}

/*
 * Catch-all route, same URLs as tabilga.kg:
 * - /stiralnyye-mashiny/, /tehnika-kuhni/gazovyye-plity/ → that category
 * - /charity/, /lotereya/ → that blog category
 * - /kuhonnyj-garnitur-gabrijella-new/ (any other single segment) → that
 *   product, or that blog post
 */
export function CategoryByPath() {
  const { pathname } = useLocation();
  const categories = useCategories();
  const { data: blogData, error: blogError } = useApi(getPostCategories, "post-categories");
  const blogCategories = blogData ?? (blogError ? [] : null);

  if (!categories || !blogCategories) return <Status>Загрузка...</Status>;

  const category = findCategoryByPath(categories, pathname);

  const segments = pathname.split("/").filter(Boolean);
  if (!category && segments.length === 1) {
    const slug = decodeURIComponent(segments[0]);
    const blogCategory = blogCategories.find((c) => c.slug === slug);
    if (blogCategory) return <BlogCategory key={`b${blogCategory.id}`} category={blogCategory} />;
    return <SlugPage key={slug} slug={slug} />;
  }

  if (!category) return <Status>Страница не найдена.</Status>;

  return <CategoryView key={`c${category.id}`} categoryId={category.id} />;
}

export default CategoryPage;
