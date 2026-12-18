import { useState } from "react";
import Slider from "react-slick";
import SliderArrow from "./SliderArrow.jsx";
import ProductLightbox from "./ProductLightbox.jsx";
import "slick-carousel/slick/slick.css";

const lightboxImages = [
  { src: "/images/products/delano-2026-1-ky-full.jpg", caption: "Диван угловой Дэлано (2026) с лежаком 1 KY" },
  { src: "/images/products/delano-2026-2-ru-full.jpg", caption: "Диван угловой Дэлано (2026) с лежаком 2 RU" },
  { src: "/images/products/delano-2026-3-full.jpg", caption: "Диван угловой Дэлано (2026) с лежаком 3" },
  { src: "/images/products/delano-2026-5-full.jpg", caption: "Диван угловой Дэлано (2026) с лежаком 5" },
  { src: "/images/products/delano-2026-2-full.jpg", caption: "Диван угловой Дэлано (2026) с лежаком 2" },
  { src: "/images/products/delano-2026-1-full.jpg", caption: "Диван угловой Дэлано (2026) с лежаком 1" },
  { src: "/images/products/delano-2026-4-full.jpg", caption: "Диван угловой Дэлано (2026) с лежаком 4" },
];

// Hover zoom: show the full-size photo and move it with the mouse.
function zoomMove(e) {
  const box = e.currentTarget;
  const rect = box.getBoundingClientRect();
  const x = ((e.clientX - rect.left) / rect.width) * 100;
  const y = ((e.clientY - rect.top) / rect.height) * 100;
  box.style.backgroundImage = `url("${box.dataset.zoom}")`;
  box.style.backgroundPosition = `${x}% ${y}%`;
  box.classList.add("is-zooming");
}

function zoomLeave(e) {
  e.currentTarget.classList.remove("is-zooming");
}

function ProductGallery() {
  const [active, setActive] = useState(0);
  const [mainSlider, setMainSlider] = useState(null);
  const [thumbSlider, setThumbSlider] = useState(null);
  const [lightbox, setLightbox] = useState(null);

  const openLightbox = (index, e) => {
    const rect = e.currentTarget.querySelector("img").getBoundingClientRect();
    e.currentTarget.classList.remove("is-zooming");
    setLightbox({ index, rect });
  };

  const gallerySettings = {
    infinite: false,
    speed: 400,
    cssEase: "ease",
    draggable: false,
    adaptiveHeight: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    beforeChange: (current, next) => setActive(next),
    prevArrow: (
      <SliderArrow
        side="ProductDetail-arrow ProductDetail-arrow-prev"
        icon="far fa-arrow-alt-circle-left"
        label="Предыдущее фото"
      />
    ),
    nextArrow: (
      <SliderArrow
        side="ProductDetail-arrow ProductDetail-arrow-next"
        icon="far fa-arrow-alt-circle-right"
        label="Следующее фото"
      />
    ),
  };

  const thumbSettings = {
    infinite: false,
    speed: 500,
    cssEase: "ease",
    slidesToShow: 4,
    slidesToScroll: 1,
    swipeToSlide: true,
    focusOnSelect: true,
    prevArrow: (
      <SliderArrow
        side="ProductDetail-thumbs-arrow ProductDetail-thumbs-prev"
        icon="fas fa-arrow-circle-left"
        label="Предыдущие миниатюры"
      />
    ),
    nextArrow: (
      <SliderArrow
        side="ProductDetail-thumbs-arrow ProductDetail-thumbs-next"
        icon="fas fa-arrow-circle-right"
        label="Следующие миниатюры"
      />
    ),
  };

  return (
    <>
      <div className="ProductDetail-gallery">
        <Slider
          ref={setMainSlider}
          asNavFor={thumbSlider}
          {...gallerySettings}
          className="ProductDetail-slider"
        >
          <div>
            <div
              className="ProductDetail-zoom"
              data-zoom="/images/products/delano-2026-1-ky-full.jpg"
              onMouseMove={zoomMove}
              onMouseLeave={zoomLeave}
              onClick={(e) => openLightbox(0, e)}
            >
              <img src="/images/products/delano-2026-1-ky.jpg" alt="Диван угловой Дэлано (2026) с лежаком 1 KY" width="600" height="600" />
            </div>
          </div>
          <div>
            <div
              className="ProductDetail-zoom"
              data-zoom="/images/products/delano-2026-2-ru-full.jpg"
              onMouseMove={zoomMove}
              onMouseLeave={zoomLeave}
              onClick={(e) => openLightbox(1, e)}
            >
              <img src="/images/products/delano-2026-2-ru.jpg" alt="Диван угловой Дэлано (2026) с лежаком 2 RU" width="600" height="600" />
            </div>
          </div>
          <div>
            <div
              className="ProductDetail-zoom"
              data-zoom="/images/products/delano-2026-3-full.jpg"
              onMouseMove={zoomMove}
              onMouseLeave={zoomLeave}
              onClick={(e) => openLightbox(2, e)}
            >
              <img src="/images/products/delano-2026-3.jpg" alt="Диван угловой Дэлано (2026) с лежаком 3" width="600" height="600" />
            </div>
          </div>
          <div>
            <div
              className="ProductDetail-zoom"
              data-zoom="/images/products/delano-2026-5-full.jpg"
              onMouseMove={zoomMove}
              onMouseLeave={zoomLeave}
              onClick={(e) => openLightbox(3, e)}
            >
              <img src="/images/products/delano-2026-5.jpg" alt="Диван угловой Дэлано (2026) с лежаком 5" width="600" height="600" />
            </div>
          </div>
          <div>
            <div
              className="ProductDetail-zoom"
              data-zoom="/images/products/delano-2026-2-full.jpg"
              onMouseMove={zoomMove}
              onMouseLeave={zoomLeave}
              onClick={(e) => openLightbox(4, e)}
            >
              <img src="/images/products/delano-2026-2.jpg" alt="Диван угловой Дэлано (2026) с лежаком 2" width="600" height="600" />
            </div>
          </div>
          <div>
            <div
              className="ProductDetail-zoom"
              data-zoom="/images/products/delano-2026-1-full.jpg"
              onMouseMove={zoomMove}
              onMouseLeave={zoomLeave}
              onClick={(e) => openLightbox(5, e)}
            >
              <img src="/images/products/delano-2026-1.jpg" alt="Диван угловой Дэлано (2026) с лежаком 1" width="600" height="600" />
            </div>
          </div>
          <div>
            <div
              className="ProductDetail-zoom"
              data-zoom="/images/products/delano-2026-4-full.jpg"
              onMouseMove={zoomMove}
              onMouseLeave={zoomLeave}
              onClick={(e) => openLightbox(6, e)}
            >
              <img src="/images/products/delano-2026-4.jpg" alt="Диван угловой Дэлано (2026) с лежаком 4" width="600" height="600" />
            </div>
          </div>
        </Slider>

        <Slider
          ref={setThumbSlider}
          asNavFor={mainSlider}
          {...thumbSettings}
          className="ProductDetail-thumbs"
        >
          <div>
            <div className={active === 0 ? "ProductDetail-thumb is-active" : "ProductDetail-thumb"}>
              <img src="/images/products/delano-2026-1-ky-thumb.jpg" alt="" width="100" height="100" />
            </div>
          </div>
          <div>
            <div className={active === 1 ? "ProductDetail-thumb is-active" : "ProductDetail-thumb"}>
              <img src="/images/products/delano-2026-2-ru-thumb.jpg" alt="" width="100" height="100" />
            </div>
          </div>
          <div>
            <div className={active === 2 ? "ProductDetail-thumb is-active" : "ProductDetail-thumb"}>
              <img src="/images/products/delano-2026-3-thumb.jpg" alt="" width="100" height="100" />
            </div>
          </div>
          <div>
            <div className={active === 3 ? "ProductDetail-thumb is-active" : "ProductDetail-thumb"}>
              <img src="/images/products/delano-2026-5-thumb.jpg" alt="" width="100" height="100" />
            </div>
          </div>
          <div>
            <div className={active === 4 ? "ProductDetail-thumb is-active" : "ProductDetail-thumb"}>
              <img src="/images/products/delano-2026-2-thumb.jpg" alt="" width="100" height="100" />
            </div>
          </div>
          <div>
            <div className={active === 5 ? "ProductDetail-thumb is-active" : "ProductDetail-thumb"}>
              <img src="/images/products/delano-2026-1-thumb.jpg" alt="" width="100" height="100" />
            </div>
          </div>
          <div>
            <div className={active === 6 ? "ProductDetail-thumb is-active" : "ProductDetail-thumb"}>
              <img src="/images/products/delano-2026-4-thumb.jpg" alt="" width="100" height="100" />
            </div>
          </div>
        </Slider>
      </div>

      {lightbox && (
        <ProductLightbox
          images={lightboxImages}
          startIndex={lightbox.index}
          originRect={lightbox.rect}
          onClose={() => setLightbox(null)}
        />
      )}
    </>
  );
}

export default ProductGallery;
