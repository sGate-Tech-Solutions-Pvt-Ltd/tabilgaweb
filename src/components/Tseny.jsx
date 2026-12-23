import WpPage from "./WpPage.jsx";

const TSENY_CLASSES = {
  section: "tseny",
  container: "container",
  title: "pagetitle",
  notice: "tseny-notice",
};

function Tseny() {
  return <WpPage slug="tseny" crumbLabel="Цены" path="/Tseny" classes={TSENY_CLASSES} />;
}

export default Tseny;
