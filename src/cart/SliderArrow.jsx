function SliderArrow({ className, onClick, side, icon, label }) {
  const disabled = className.includes("slick-disabled");
  return (
    <button
      type="button"
      className={`${side}${disabled ? " is-disabled" : ""}`}
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
    >
      <i className={icon} aria-hidden="true"></i>
    </button>
  );
}

export default SliderArrow;
