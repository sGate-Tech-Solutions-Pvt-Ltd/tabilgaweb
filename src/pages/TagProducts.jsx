import { Link, useParams } from "react-router";
import {
  decodeHtml,
  getProductsByTag,
  priceHtml,
  productBadge,
  productLink,
  truncate,
  useApi,
} from "../api/woocommerce.js";
import Loader from "../components/Loader.jsx";
import { usePageMeta } from "../seo/usePageMeta.js";

function ProductCard({ product }) {
  const name = decodeHtml(product.name);
  const [first, second] = product.images;
  const badge = productBadge(product);
  const to = productLink(product);

  return (
    <div className="hProduct-item">
      <h5 className="hProduct-title">
        <Link to={to} title={name}>
          {truncate(name)}
        </Link>
      </h5>
      <div className="hProduct-image">
        <Link to={to}>
          {first && (
            <img
              src={first.src}
              srcSet={first.srcset}
              sizes="(max-width: 768px) 100vw, 300px"
              alt={first.alt || name}
              width="600"
              height="600"
              loading="lazy"
            />
          )}
          {second && (
            <img
              src={second.src}
              srcSet={second.srcset}
              sizes="(max-width: 768px) 100vw, 300px"
              alt=""
              width="600"
              height="600"
              loading="lazy"
            />
          )}
        </Link>
        {badge && <span className="hProduct-badge">{badge}</span>}
      </div>
      <p
        className="hProduct-price"
        dangerouslySetInnerHTML={{ __html: priceHtml(product) }}
      />
    </div>
  );
}

const TAG_LABELS = {
  377: "Стиральные Машины",
  304: "Газовые Плиты",
  267: "Телевизоры",
  378: "Пылесосы",
  511: "Микроволновые печи",
  423: "Мини духовки",
  436: "Мультиварки",
  426: "Водонагреватели",
  518: "Обогреватели",
  380: "Холодильники",
};

function TagProducts() {
  const { tagId } = useParams();
  const { data, loading, error } = useApi(
    (signal) => getProductsByTag(tagId, { per_page: 24 }, signal),
    `tag-${tagId}`,
  );
  usePageMeta({ title: TAG_LABELS[tagId] ?? "Товары" });

  return (
    <section className="hProductMain">
      <div className="container">
        <div className="tittleCommon">
          <h2>{TAG_LABELS[tagId] ?? "Товары"}</h2>
        </div>

        {loading && <Loader />}
        {error && <p className="homeStatus">Не удалось загрузить товары.</p>}
        {data?.length === 0 && <p className="homeStatus">Товары не найдены.</p>}

        {data?.length > 0 && (
          <div className="hProductinn">
            <div className="grid grid-cols-12">
              {data.map((product) => (
                <div
                  key={product.id}
                  className="col-span-12 md:col-span-4 lg:col-span-3"
                >
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default TagProducts;
