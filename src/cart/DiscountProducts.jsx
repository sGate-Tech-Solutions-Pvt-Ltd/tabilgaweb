import { Link } from "react-router";
import Slider from "react-slick";
import SliderArrow from "./SliderArrow.jsx";
import "slick-carousel/slick/slick.css";

function DiscountProducts() {
  const relatedSettings = {
    infinite: true,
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

  return (
    <section className="ProductDetail-related">
      <div className="container">
        <div className="ProductDetail-related-head">
          <h2>Товары по Скидке</h2>
        </div>
      </div>
      <div className="ProductDetail-related-slider">
        <Slider {...relatedSettings}>
            <div className="ProductDetail-related-item">
              <Link to="#">
                <img src="/images/products/konditsioner-atlantic-asafa09-300.jpg" alt="Кондиционер ATLANTIC ASAFA09" width="300" height="300" loading="lazy" />
                <span className="ProductDetail-related-title">Кондиционер ATLANTIC ASAFA09</span>
              </Link>
              <p className="ProductDetail-related-price">
                <del>41,000.00сом</del>
                <span>34,000.00сом – 36,000.00сом</span>
              </p>
            </div>

            <div className="ProductDetail-related-item">
              <Link to="#">
                <img src="/images/products/mobilnyj-kondicioner-ballu-na-25-kvadratov-300.jpg" alt="Мобильный кондиционер Ballu на 25 квадратов" width="300" height="300" loading="lazy" />
                <span className="ProductDetail-related-title">Мобильный кондиционер Ballu на 25 квадратов</span>
              </Link>
              <p className="ProductDetail-related-price">
                <del>32,000.00сом</del>
                <span>25,000.00сом – 27,000.00сом</span>
              </p>
            </div>

            <div className="ProductDetail-related-item">
              <Link to="#">
                <img src="/images/products/divan-uglovoj-tarijel-s-lezhakom-300.jpg" alt="Диван угловой «Тариэль» с лежаком" width="300" height="300" loading="lazy" />
                <span className="ProductDetail-related-title">Диван угловой "Тариэль" с лежаком</span>
              </Link>
              <p className="ProductDetail-related-price">
                <del>42,000.00сом</del>
                <span>35,000.00сом – 37,000.00сом</span>
              </p>
            </div>

            <div className="ProductDetail-related-item">
              <Link to="#">
                <img src="/images/products/spalnii-garnitur-valeriya-5-300.jpg" alt="Спальный гарнитур «Валерия-5»" width="300" height="300" loading="lazy" />
                <span className="ProductDetail-related-title">Спальный гарнитур "Валерия-5"</span>
              </Link>
              <p className="ProductDetail-related-price">
                <del>99,000.00сом</del>
                <span>88,000.00сом – 93,000.00сом</span>
              </p>
            </div>

            <div className="ProductDetail-related-item">
              <Link to="#">
                <img src="/images/products/gazovaya-i-elektroplita-itimat-2-2-300.jpg" alt="Газовая и электроплита Itimat 2-2" width="300" height="300" loading="lazy" />
                <span className="ProductDetail-related-title">Газовая и электроплита Itimat 2-2</span>
              </Link>
              <p className="ProductDetail-related-price">
                <del>26,500.00сом</del>
                <span>19,500.00сом – 21,500.00сом</span>
              </p>
            </div>

            <div className="ProductDetail-related-item">
              <Link to="#">
                <img src="/images/products/pylesos-samsung-1800-vt-chernyj-300.jpg" alt="Пылесос Samsung мощностью 1800 Вт черный" width="300" height="300" loading="lazy" />
                <span className="ProductDetail-related-title">Пылесос Samsung мощностью 1800 Вт черный</span>
              </Link>
              <p className="ProductDetail-related-price">
                <del>11,500.00сом</del>
                <span>7,500.00сом – 8,500.00сом</span>
              </p>
            </div>
        </Slider>
      </div>
    </section>
  );
}

export default DiscountProducts;
