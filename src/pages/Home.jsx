import { Link } from "react-router";
import {
  decodeHtml,
  getProducts,
  getProductTags,
  priceHtml,
  productBadge,
  productLink,
  truncate,
  useApi,
} from "../api/woocommerce.js";

function SectionStatus({ loading, error, empty }) {
  if (loading) return <p className="homeStatus">Загрузка...</p>;
  if (error) return <p className="homeStatus">Не удалось загрузить товары.</p>;
  if (empty) return <p className="homeStatus">Товары не найдены.</p>;
  return null;
}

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

function ProductGridSection({ title, params }) {
  const key = JSON.stringify(params);
  const { data, loading, error } = useApi(
    (signal) => getProducts(params, signal),
    key,
  );

  return (
    <section className="hProductMain">
      <div className="container">
        <div className="tittleCommon">
          <h2>{title}</h2>
        </div>

        <SectionStatus loading={loading} error={error} empty={data?.length === 0} />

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

function SmallProductItem({ product }) {
  const name = decodeHtml(product.name);
  const image = product.images[0];
  const to = productLink(product);

  return (
    <div className="hsmallP-item">
      {image && (
        <Link to={to}>
          <img
            className="hsmallP-image"
            src={image.thumbnail}
            alt={image.alt || name}
            width="300"
            height="300"
            loading="lazy"
          />
        </Link>
      )}
      <div className="hsmallP-content">
        <h5 className="hsmallP-title">
          <Link to={to}>{name}</Link>
        </h5>
        <p
          className="hsmallP-price"
          dangerouslySetInnerHTML={{ __html: priceHtml(product) }}
        />
      </div>
    </div>
  );
}

function BestSellersSection() {
  const { data, loading, error } = useApi(
    (signal) =>
      getProducts({ per_page: 6, orderby: "popularity", order: "desc" }, signal),
    "bestsellers",
  );

  // 3 columns × 2 items, same layout as the original design
  const columns = data ? [data.slice(0, 2), data.slice(2, 4), data.slice(4, 6)] : [];

  return (
    <section className="hsmallMain">
      <div className="container">
        <div className="tittleCommon">
          <h2>Самые продаваемые товары 2025 – Бишкек</h2>
        </div>

        <SectionStatus loading={loading} error={error} empty={data?.length === 0} />

        {data?.length > 0 && (
          <div className="hsmallInner">
            <div className="grid grid-cols-12 gap-x-7.5 gap-y-5">
              {columns.map((items, i) => (
                <div key={i} className="col-span-12 md:col-span-4">
                  {items.map((product) => (
                    <SmallProductItem key={product.id} product={product} />
                  ))}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function TagsSection() {
  const { data, loading, error } = useApi(
    (signal) => getProductTags({ per_page: 100 }, signal),
    "tags",
  );

  const tags = (data || []).filter((tag) => tag.count > 0);

  return (
    <section className="hTagsMain">
      <div className="container">
        <div className="tittleCommon">
          <h2>Популярные метки</h2>
        </div>

        <SectionStatus loading={loading} error={error} empty={data && tags.length === 0} />

        {tags.length > 0 && (
          <ul className="hTags-list">
            {tags.map((tag) => (
              <li key={tag.id}>
                <Link to={`/product-tag/${tag.slug}`} className="hTags-item">
                  {decodeHtml(tag.name)}
                  <span className="hTags-count">{tag.count}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

function Home() {
  return (
    <>
      <section className="homeProduct">
        <div className="container">
          <div className="grid grid-cols-12 gap-y-5">
            <div className="col-span-4 md:col-span-3">
              <div className="homeProduct-item">
                <Link to="/dvuhkamernye-holodilniki">
                  <img
                    src="/images/home/fridge.png"
                    alt=""
                    width="70"
                    height="70"
                  />
                  <h2 className="homeProduct-title">Холодильники</h2>
                </Link>
              </div>
            </div>

            <div className="col-span-4 md:col-span-3">
              <div className="homeProduct-item">
                <Link to="#">
                  <img
                    src="/images/home/furniture.png"
                    alt=""
                    width="70"
                    height="70"
                  />
                  <h2 className="homeProduct-title">Мебель</h2>
                </Link>
              </div>
            </div>

            <div className="col-span-4 md:col-span-3">
              <div className="homeProduct-item">
                <Link to="#">
                  <img
                    src="/images/home/washing-machine.png"
                    alt=""
                    width="70"
                    height="70"
                  />
                  <h2 className="homeProduct-title">Стиральные Машины</h2>
                </Link>
              </div>
            </div>

            <div className="col-span-4 md:col-span-3">
              <div className="homeProduct-item">
                <Link to="#">
                  <img
                    src="/images/home/gas-stove.png"
                    alt=""
                    width="70"
                    height="70"
                  />
                  <h2 className="homeProduct-title">Газовые Плиты</h2>
                </Link>
              </div>
            </div>

            <div className="col-span-4 md:col-span-3">
              <div className="homeProduct-item">
                <Link to="#">
                  <img
                    src="/images/home/tv.png"
                    alt=""
                    width="70"
                    height="70"
                  />
                  <h2 className="homeProduct-title">Телевизоры</h2>
                </Link>
              </div>
            </div>

            <div className="col-span-4 md:col-span-3">
              <div className="homeProduct-item">
                <Link to="#">
                  <img
                    src="/images/home/vacuum-cleaner.png"
                    alt=""
                    width="70"
                    height="70"
                  />
                  <h2 className="homeProduct-title">Пылесосы</h2>
                </Link>
              </div>
            </div>

            <div className="col-span-4 md:col-span-3">
              <div className="homeProduct-item">
                <Link to="#">
                  <img
                    src="/images/home/microwave.png"
                    alt=""
                    width="70"
                    height="70"
                  />
                  <h2 className="homeProduct-title">Микроволновые печи</h2>
                </Link>
              </div>
            </div>

            <div className="col-span-4 md:col-span-3">
              <div className="homeProduct-item">
                <Link to="#">
                  <img
                    src="/images/home/mini-oven.png"
                    alt=""
                    width="70"
                    height="70"
                  />
                  <h2 className="homeProduct-title">Мини духовки</h2>
                </Link>
              </div>
            </div>

            <div className="col-span-4 md:col-span-3">
              <div className="homeProduct-item">
                <Link to="#">
                  <img
                    src="/images/home/multicooker.png"
                    alt=""
                    width="70"
                    height="70"
                  />
                  <h2 className="homeProduct-title">Мультиварки</h2>
                </Link>
              </div>
            </div>

            <div className="col-span-4 md:col-span-3">
              <div className="homeProduct-item">
                <Link to="#">
                  <img
                    src="/images/home/water-heater.png"
                    alt=""
                    width="70"
                    height="70"
                  />
                  <h2 className="homeProduct-title">Водо&shy;нагреватели</h2>
                </Link>
              </div>
            </div>

            <div className="col-span-4 md:col-span-3">
              <div className="homeProduct-item">
                <Link to="#">
                  <img
                    src="/images/home/heater.png"
                    alt=""
                    width="70"
                    height="70"
                  />
                  <h2 className="homeProduct-title">Обогреватели</h2>
                </Link>
              </div>
            </div>

            <div className="col-span-4 md:col-span-3">
              <div className="homeProduct-item">
                <Link to="#">
                  <img
                    src="/images/home/charity.png"
                    alt=""
                    width="70"
                    height="70"
                  />
                  <h2 className="homeProduct-title">
                    Благотвори&shy;тельность
                  </h2>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ProductGridSection
        title="Новые товары в Бишкеке"
        params={{ per_page: 12, orderby: "date", order: "desc" }}
      />

      <ProductGridSection
        title="Товары со скидкой"
        params={{ on_sale: true, per_page: 12 }}
      />

      <BestSellersSection />

      <TagsSection />

      <section className="gauranteeicon">
        <div className="container">
          <div className="grid grid-cols-12 gap-y-5">
            <div className="col-span-12 md:col-span-6 lg:col-span-3">
              <div className="gauranteeicon-item">
                <svg
                  aria-hidden="true"
                  width="44"
                  height="44"
                  viewBox="0 0 44 44"
                  fill="none"
                >
                  <path d="M10 6L33.5 17.5" stroke="#2449CE" strokeWidth="2" />
                  <path
                    d="M43 12.4545L19.6667 1L1 11.6909M43 12.4545V32.3091L24.3333 43M43 12.4545L24.3333 22.3818M24.3333 43L1 31.5455V11.6909M24.3333 43V22.3818M1 11.6909L24.3333 22.3818"
                    stroke="#2449CE"
                    strokeWidth="2"
                  />
                </svg>
                <div>
                  <h3 className="gauranteeicon-title">Срочная Доставка</h3>
                  <p className="gauranteeicon-text">
                    Без праздников и выходных
                  </p>
                </div>
              </div>
            </div>

            <div className="col-span-12 md:col-span-6 lg:col-span-3">
              <div className="gauranteeicon-item">
                <svg
                  aria-hidden="true"
                  width="44"
                  height="44"
                  viewBox="0 0 44 44"
                  fill="none"
                >
                  <path
                    d="M6.85085 2H1V0H8.60955L13.9746 30H36.8179L42.0322 8.54867L44 8.91079L38.4841 32H12.216L6.85085 2Z"
                    fill="#2449CE"
                  />
                  <path
                    d="M23.0173 4L24.4315 5.41293L20.8284 9.01273L32 9.01273V25H30V11.0109L20.8257 11.0109L24.4315 14.6134L23.0173 16.0263L17.1266 10.141L17.128 10.1397L17 10.0118L23.0173 4Z"
                    fill="#2449CE"
                  />
                  <circle
                    cx="34"
                    cy="39"
                    r="4"
                    stroke="#2449CE"
                    strokeWidth="2"
                  />
                  <circle
                    cx="16"
                    cy="39"
                    r="4"
                    stroke="#2449CE"
                    strokeWidth="2"
                  />
                </svg>
                <div>
                  <h3 className="gauranteeicon-title">Быстрые Покупки</h3>
                  <p className="gauranteeicon-text">Гарантия Качества</p>
                </div>
              </div>
            </div>

            <div className="col-span-12 md:col-span-6 lg:col-span-3">
              <div className="gauranteeicon-item">
                <svg
                  aria-hidden="true"
                  width="44"
                  height="44"
                  viewBox="0 0 44 44"
                  fill="none"
                >
                  <path
                    d="M1 38C1 34.134 4.13401 31 8 31H22C25.866 31 29 34.134 29 38V43H1V38Z"
                    stroke="#2449CE"
                    strokeWidth="2"
                  />
                  <circle
                    cx="15"
                    cy="20"
                    r="7"
                    stroke="#2449CE"
                    strokeWidth="2"
                  />
                  <path
                    d="M26.0526 8.53333V1H43V11.8H30.3158H30.0769L29.8638 11.908L25.2578 14.2417L26.0428 8.67293L26.0526 8.60348V8.53333Z"
                    stroke="#2449CE"
                    strokeWidth="2"
                  />
                </svg>
                <div>
                  <h3 className="gauranteeicon-title">Мы открыты 24/7</h3>
                  <p className="gauranteeicon-text">Оператор всегда на линии</p>
                </div>
              </div>
            </div>

            <div className="col-span-12 md:col-span-6 lg:col-span-3">
              <div className="gauranteeicon-item">
                <svg
                  aria-hidden="true"
                  width="44"
                  height="44"
                  viewBox="0 0 44 44"
                  fill="none"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M42 17V28C42 29.1046 41.1046 30 40 30V32C42.2091 32 44 30.2091 44 28V6C44 3.79086 42.2091 2 40 2H4C1.79086 2 0 3.79086 0 6V28C0 30.2091 1.79086 32 4 32H22V30H4C2.89543 30 2 29.1046 2 28V17H42ZM40 4H4C2.89543 4 2 4.89543 2 6V8H42V6C42 4.89543 41.1046 4 40 4ZM42 10H2V15H42V10Z"
                    fill="#2449CE"
                  />
                  <path d="M6 23H16V25H6V23Z" fill="#2449CE" />
                  <rect
                    x="23"
                    y="27"
                    width="16"
                    height="14"
                    rx="1"
                    stroke="#2449CE"
                    strokeWidth="2"
                  />
                  <path
                    d="M27 26C27 23.7909 28.7909 22 31 22C33.2091 22 35 23.7909 35 26V27H27V26Z"
                    stroke="#2449CE"
                    strokeWidth="2"
                  />
                  <rect x="30" y="33" width="2" height="4" fill="#2449CE" />
                </svg>
                <div>
                  <h3 className="gauranteeicon-title">Купи в кредит</h3>
                  <p className="gauranteeicon-text">
                    100% безопасность покупок
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
