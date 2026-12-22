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
  getAttributes,
  getAttributeTerms,
  getCollectionData,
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
import {
  attributeLabel,
  attributePrefixFor,
  attributesFor,
  shopParentFor,
} from "../api/catalogConfig.js";

const PER_PAGE = 24;

const SORTS = {
  date: { orderby: "date", order: "desc", label: "Свежие объявления" },
  price: { orderby: "price", order: "asc", label: "По цене (сначала дешевле)" },
  "price-desc": { orderby: "price", order: "desc", label: "По цене (сначала дорогие)" },
  popularity: { orderby: "popularity", order: "desc", label: "По популярности" },
};

const byName = (a, b) =>
  decodeHtml(a.name).localeCompare(decodeHtml(b.name), "ru", { numeric: true });

/* ---------- data: filters for one category ---------- */

const STOCK_LABELS = {
  instock: "В наличии",
  outofstock: "Нет в наличии",
  onbackorder: "Под заказ",
};

// Attributes for this category (or tag), their terms, per-term counts,
// stock counts and price range — all from /products/collection-data.
function useCategoryFilters(categories, category, tagId) {
  const categoryId = category?.id;
  // tags have no product type, so no attribute filters for tag pages
  const prefix = category ? attributePrefixFor(categories, category) : null;
  const key = categoryId ? `filters:c${categoryId}` : tagId ? `filters:t${tagId}` : null;

  const { data, loading } = useApi(
    async (signal) => {
      const attributes = attributesFor(await getAttributes(), prefix);
      const [collection, termLists] = await Promise.all([
        getCollectionData(
          { category: categoryId, tag: tagId, taxonomies: attributes.map((a) => a.taxonomy) },
          signal,
        ),
        Promise.all(attributes.map((a) => getAttributeTerms(a.id))),
      ]);

      const counts = new Map(
        (collection.attribute_counts || []).map((c) => [c.term, Number(c.count)]),
      );

      const groups = attributes
        .map((attribute, i) => ({
          attribute,
          label: attributeLabel(attribute),
          // only terms that actually have products in this category
          terms: termLists[i]
            .filter((t) => counts.get(t.id) > 0)
            .map((t) => ({ ...t, count: counts.get(t.id) }))
            .sort(byName),
        }))
        .filter((g) => g.terms.length > 0);

      const range = collection.price_range;
      const unit = range?.currency_minor_unit ?? 2;
      const price = range
        ? {
            min: Math.floor(fromMinor(range.min_price, unit)),
            max: Math.ceil(fromMinor(range.max_price, unit)),
            unit,
            symbol: range.currency_symbol || "сом",
          }
        : null;

      const stock = (collection.stock_status_counts || [])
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
            <Link to="/checkout" className="Refrigerators-cart">
              <i className="fas fa-shopping-cart"></i>
              Купить
            </Link>
          </div>
        </div>
      </div>
    </li>
  );
}

// 1 2 3 4 … 57 58 59 Next
function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;

  const pages = [];
  for (let p = 1; p <= totalPages; p++) {
    if (p <= 1 || p > totalPages - 1 || Math.abs(p - page) <= 2) pages.push(p);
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
  } = useCategoryFilters(categories, category, tag ? tagId : null);

  // Sub-categories (e.g. 457 Електроника → its shops). Same data as
  // /products/categories?parent=457, but the API ignores ?parent=, so we filter here.
  const children = categoryChildren(categories, categoryId).sort(byName);

  // As on tabilga.kg:
  // - furniture (/mebel/): sub-categories as image tiles
  // - appliances (/stiralnyye-mashiny/ …): brand logos next to the sort box,
  //   brands without a logo as a plain link list below
  const isFurniture = categoryTrail(categories, category).some((c) =>
    decodeHtml(c.name).toLowerCase().includes("мебел"),
  );
  const brands = isFurniture ? [] : children.filter((c) => c.image);
  const plainChildren = isFurniture ? [] : children.filter((c) => !c.image);
  const tileChildren = isFurniture ? children : [];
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
  const [draftBrands, setDraftBrands] = useState(new Set()); // sub-category ids
  const [applied, setApplied] = useState({ terms: {}, price: null, stock: [], brands: [] });

  // Categories like "Стиральные Машины" have no brand attribute in the store,
  // but their brands are sub-categories — offer those as the "Брэнд" filter.
  const brandOptions =
    !isFurniture && !groups.some((g) => g.label === "Брэнд") ? children.filter((c) => c.count > 0) : [];

  useEffect(() => {
    if (price) setDraftPrice([price.min, price.max]);
  }, [price]);

  const productParams = {
    ...(categoryId
      ? { category: applied.brands.length ? applied.brands.join(",") : categoryId }
      : { tag: tagId }),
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
      brands: [...draftBrands],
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

  const toggleBrand = (id) => {
    setDraftBrands((current) => {
      const set = new Set(current);
      set.has(id) ? set.delete(id) : set.add(id);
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
                      <div key={b.id}>
                        <Link to={categoryLink(b)} className="Refrigerators-brand" title={decodeHtml(b.name)}>
                          <img src={b.image.thumbnail || b.image.src} alt={decodeHtml(b.name)} />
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

                  {/* furniture: sub-category tiles (as on tabilga.kg/mebel/) */}
                  {tileChildren.length > 0 && (
                    <ul className="Refrigerators-subcat-grid">
                      {tileChildren.map((c) => (
                        <li key={c.id}>
                          <Link to={categoryLink(c)}>
                            {c.image && (
                              <img
                                src={c.image.thumbnail || c.image.src}
                                alt={c.image.alt || decodeHtml(c.name)}
                                width="100"
                                height="100"
                                loading="lazy"
                              />
                            )}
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

                {plainChildren.length > 0 && (
                  <ul className="Refrigerators-subcats">
                    {plainChildren.map((c) => (
                      <li key={c.id}>
                        <Link to={categoryLink(c)}>
                          {decodeHtml(c.name)} <span>({c.count})</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}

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

                  {brandOptions.length > 0 && (
                    <FilterGroup id="brands" title="Брэнд" closed={closed.brands} onToggle={toggleGroup}>
                      <ul className="Refrigerators-filter-list">
                        {brandOptions.map((b) => (
                          <li key={b.id}>
                            <label>
                              <input
                                type="checkbox"
                                checked={draftBrands.has(b.id)}
                                onChange={() => toggleBrand(b.id)}
                              />
                              <span>{decodeHtml(b.name)}</span>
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
 * /category/:id → /products?category=ID
 * /tag/:id      → /products?tag=ID   (type="tag")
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

/*
 * Catch-all route, same URLs as tabilga.kg:
 * - /stiralnyye-mashiny/, /tehnika-kuhni/gazovyye-plity/ → that category
 * - /kuhonnyj-garnitur-gabrijella-new/ (any other single segment) → that product
 */
export function CategoryByPath() {
  const { pathname } = useLocation();
  const categories = useCategories();

  if (!categories) {
    return (
      <div className="container">
        <p className="homeStatus">Загрузка...</p>
      </div>
    );
  }

  const category = findCategoryByPath(categories, pathname);

  // Not a category: tabilga.kg product URLs are one segment, /<product-slug>/
  const segments = pathname.split("/").filter(Boolean);
  if (!category && segments.length === 1) {
    const slug = decodeURIComponent(segments[0]);
    return <ProductDetails key={slug} slug={slug} />;
  }

  if (!category) {
    return (
      <div className="container">
        <p className="homeStatus">Страница не найдена.</p>
      </div>
    );
  }

  return <CategoryView key={`c${category.id}`} categoryId={category.id} />;
}

export default CategoryPage;
