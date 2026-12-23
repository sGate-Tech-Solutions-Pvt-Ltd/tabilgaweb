import WpPage from "./WpPage.jsx";

const DOSTAVKA_CLASSES = {
  section: "dostavka",
  container: "w-full lg:w-[790px] m-auto px-[15px]",
  title: "pagetitle",
  heading: "dostavka-heading",
  text: "dostavka-text",
  slider: "dostavka-slider",
  slide: "dostavka-slide",
  dots: "dostavka-dots",
  arrow: "dostavka-arrow",
  tableWrap: "dostavka-table-wrap",
  table: "dostavka-table",
};

function Dostavka() {
  return <WpPage slug="dostavka" crumbLabel="Доставка" path="/Dostavka" classes={DOSTAVKA_CLASSES} />;
}

export default Dostavka;
