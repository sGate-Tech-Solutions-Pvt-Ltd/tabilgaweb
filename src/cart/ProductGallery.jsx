import { useState } from "react";
import Slider from "react-slick";
import SliderArrow from "./SliderArrow.jsx";
import ProductLightbox from "./ProductLightbox.jsx";
import ClientOnly from "../components/ClientOnly.jsx";
import "slick-carousel/slick/slick.css";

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

/*
 * images: product.images from the Store API
 *   [{ src (full size), thumbnail, srcset, alt, name }]
 * name: product name, used when an image has no alt text
 */
function ProductGallery({ images = [], name = "" }) {
  const [active, setActive] = useState(0);
  const [mainSlider, setMainSlider] = useState(null);
  const [thumbSlider, setThumbSlider] = useState(null);
  const [lightbox, setLightbox] = useState(null);

  const caption = (image) => image.alt || name;
  const lightboxImages = images.map((image) => ({ src: image.src, caption: caption(image) }));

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

  if (images.length === 0) return null;

  // Plain <img>s (same src/srcset/alt as the real slider) for SSR and the
  // client's pre-hydrate render — see ClientOnly.jsx.
  const fallback = (
    <div className="ProductDetail-gallery">
      {images.map((image, i) => (
        <img
          key={image.id ?? i}
          src={image.src}
          srcSet={image.srcset}
          sizes="(max-width: 1024px) 100vw, 600px"
          alt={caption(image)}
          width="600"
          height="600"
          loading={i === 0 ? undefined : "lazy"}
        />
      ))}
    </div>
  );

  return (
    <>
      <ClientOnly fallback={fallback}>
        <div className="ProductDetail-gallery">
          <Slider
            ref={setMainSlider}
            asNavFor={thumbSlider}
            {...gallerySettings}
            className="ProductDetail-slider"
          >
            {images.map((image, i) => (
              <div key={image.id ?? i}>
                <div
                  className="ProductDetail-zoom"
                  data-zoom={image.src}
                  onMouseMove={zoomMove}
                  onMouseLeave={zoomLeave}
                  onClick={(e) => openLightbox(i, e)}
                >
                  <img
                    src={image.src}
                    srcSet={image.srcset}
                    sizes="(max-width: 1024px) 100vw, 600px"
                    alt={caption(image)}
                    width="600"
                    height="600"
                  />
                </div>
              </div>
            ))}
          </Slider>

          {images.length > 1 && (
            <Slider
              ref={setThumbSlider}
              asNavFor={mainSlider}
              {...thumbSettings}
              className="ProductDetail-thumbs"
            >
              {images.map((image, i) => (
                <div key={image.id ?? i}>
                  <div className={active === i ? "ProductDetail-thumb is-active" : "ProductDetail-thumb"}>
                    <img src={image.thumbnail || image.src} alt="" width="100" height="100" />
                  </div>
                </div>
              ))}
            </Slider>
          )}
        </div>
      </ClientOnly>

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
