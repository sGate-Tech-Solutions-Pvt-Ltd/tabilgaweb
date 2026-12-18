import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

const DURATION = 366;
const SLIDESHOW_SPEED = 3000;

function ProductLightbox({ images, startIndex, originRect, onClose }) {
  const [index, setIndex] = useState(startIndex);
  const [previous, setPrevious] = useState(null);
  const [closing, setClosing] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const [playing, setPlaying] = useState(false);
  const stage = useRef(null);
  const openImage = useRef(null);
  const count = images.length;

  const goTo = useCallback(
    (next) => {
      const target = (next + count) % count;
      if (target === index) return;
      setPrevious(index);
      setIndex(target);
      setZoomed(false);
    },
    [count, index],
  );

  const close = useCallback(() => {
    setPlaying(false);
    setClosing(true);
    setTimeout(onClose, DURATION);
  }, [onClose]);

  // Opening animation: zoom the image out of the clicked photo.
  useLayoutEffect(() => {
    const img = openImage.current;
    if (!img || !originRect) return;
    const end = img.getBoundingClientRect();
    if (!end.width) return;
    const scale = originRect.width / end.width;
    const x = originRect.left - end.left;
    const y = originRect.top - end.top;
    img.style.transition = "none";
    img.style.transformOrigin = "0 0";
    img.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
    img.getBoundingClientRect();
    img.style.transition = `transform ${DURATION}ms ease`;
    img.style.transform = "";
  }, [originRect]);

  // Keyboard and page scroll lock.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") goTo(index - 1);
      if (e.key === "ArrowRight") goTo(index + 1);
    };
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [close, goTo, index]);

  // Slideshow.
  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => goTo(index + 1), SLIDESHOW_SPEED);
    return () => clearTimeout(timer);
  }, [playing, index, goTo]);

  // Remove the faded-out image once the fade has finished.
  useEffect(() => {
    if (previous === null) return;
    const timer = setTimeout(() => setPrevious(null), DURATION);
    return () => clearTimeout(timer);
  }, [previous]);

  // Zoomed in: move the large image with the mouse.
  const pan = (e) => {
    if (!zoomed) return;
    const box = stage.current;
    const rect = box.getBoundingClientRect();
    box.scrollLeft = ((e.clientX - rect.left) / rect.width) * (box.scrollWidth - rect.width);
    box.scrollTop = ((e.clientY - rect.top) / rect.height) * (box.scrollHeight - rect.height);
  };

  const onStageClick = (e) => {
    if (e.target === e.currentTarget) close();
  };

  const className = [
    "ProductDetail-lightbox",
    closing ? "is-closing" : "",
    zoomed ? "is-zoomed" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={className} role="dialog" aria-modal="true" aria-label={images[index].caption}>
      <div className="ProductDetail-lightbox-bg"></div>

      <div className="ProductDetail-lightbox-infobar">
        <span>{index + 1}</span>&nbsp;/&nbsp;<span>{count}</span>
      </div>

      <div className="ProductDetail-lightbox-toolbar">
        <button
          type="button"
          title={zoomed ? "Уменьшить" : "Увеличить"}
          onClick={() => setZoomed(!zoomed)}
        >
          <i className={zoomed ? "fas fa-search-minus" : "fas fa-search-plus"} aria-hidden="true"></i>
        </button>
        <button
          type="button"
          title={playing ? "Пауза" : "Слайд-шоу"}
          onClick={() => setPlaying(!playing)}
        >
          <i className={playing ? "fas fa-pause" : "fas fa-play"} aria-hidden="true"></i>
        </button>
        <button type="button" title="Закрыть" onClick={close}>
          <i className="fas fa-times" aria-hidden="true"></i>
        </button>
      </div>

      <div
        className="ProductDetail-lightbox-stage"
        ref={stage}
        onClick={onStageClick}
        onMouseMove={pan}
      >
        {previous !== null && (
          <img
            key={`out-${previous}`}
            className="ProductDetail-lightbox-image is-leaving"
            src={images[previous].src}
            alt=""
          />
        )}
        <img
          key={`in-${index}`}
          ref={index === startIndex ? openImage : null}
          className={previous !== null ? "ProductDetail-lightbox-image is-entering" : "ProductDetail-lightbox-image"}
          src={images[index].src}
          alt={images[index].caption}
          onClick={() => setZoomed(!zoomed)}
        />
      </div>

      <button
        type="button"
        className="ProductDetail-lightbox-arrow ProductDetail-lightbox-prev"
        title="Назад"
        onClick={() => goTo(index - 1)}
      >
        <span>
          <i className="fas fa-arrow-left" aria-hidden="true"></i>
        </span>
      </button>
      <button
        type="button"
        className="ProductDetail-lightbox-arrow ProductDetail-lightbox-next"
        title="Вперед"
        onClick={() => goTo(index + 1)}
      >
        <span>
          <i className="fas fa-arrow-right" aria-hidden="true"></i>
        </span>
      </button>

      <div className="ProductDetail-lightbox-caption">{images[index].caption}</div>

      {playing && (
        <div
          key={`progress-${index}`}
          className="ProductDetail-lightbox-progress"
          style={{ animationDuration: `${SLIDESHOW_SPEED}ms` }}
        ></div>
      )}

    </div>
  );
}

export default ProductLightbox;
