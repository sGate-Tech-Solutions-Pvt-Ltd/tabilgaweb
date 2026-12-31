import { Link } from "react-router";
import Slider from "react-slick";
import SliderArrow from "./SliderArrow.jsx";
import ClientOnly from "../components/ClientOnly.jsx";
import "slick-carousel/slick/slick.css";
import { decodeHtml, getProducts, priceHtml, productLink, useApi } from "../api/woocommerce.js";

/*
 * "Товары по Скидке": /products?on_sale=true
 * excludeId: the product being viewed, so it doesn't show up in its own list.
 */
function DiscountProducts({ excludeId }) {
  const { data } = useApi(
    (signal) => getProducts({ on_sale: true, per_page: 12 }, signal),
    "discount-products",
  );
  const products = (data || []).filter((p) => p.id !== excludeId);

  const relatedSettings = {
    infinite: products.length > 4,
    speed: 300,
    slidesToShow: 4,
    slidesToScroll: 1,
    prevArrow: (
      <SliderArrow
        side="ProductDetail-related-arrow ProductDetail-related-prev"
        icon="fas fa-chevron-circle-left"
        label="Предыдущие товары"
      />
    ),
    nextArrow: (
      <SliderArrow
        side="ProductDetail-related-arrow ProductDetail-related-next"
        icon="fas fa-chevron-circle-right"
        label="Следующие товары"
      />
    ),
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 480, settings: { slidesToShow: 1 } },
    ],
  };

  if (products.length === 0) return null;

  const items = products.map((product) => {
    const name = decodeHtml(product.name);
    const image = product.images[0];
    return (
      <div key={product.id} className="ProductDetail-related-item">
        <Link to={productLink(product)}>
          {image && (
            <img
              src={image.thumbnail || image.src}
              alt={image.alt || name}
              width="300"
              height="300"
              loading="lazy"
            />
          )}
          <span className="ProductDetail-related-title">{name}</span>
        </Link>
        <p
          className="ProductDetail-related-price"
          dangerouslySetInnerHTML={{ __html: priceHtml(product) }}
        />
      </div>
    );
  });

  return (
    <section className="ProductDetail-related">
      <div className="container">
        <div className="ProductDetail-related-head">
          <h2>Товары по Скидке</h2>
        </div>
      </div>
      <div className="ProductDetail-related-slider">
        {/* Plain grid for SSR and the client's pre-hydrate render — see ClientOnly.jsx. */}
        <ClientOnly fallback={<div className="ProductDetail-related-fallback">{items}</div>}>
          <Slider {...relatedSettings}>{items}</Slider>
        </ClientOnly>
      </div>
    </section>
  );
}

export default DiscountProducts;
