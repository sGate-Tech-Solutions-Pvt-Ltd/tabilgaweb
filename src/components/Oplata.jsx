import WpPage from "./WpPage.jsx";

const OPLATA_CLASSES = {
  section: "oplata",
  container: "w-full lg:w-[790px] m-auto px-[15px]",
  title: "pagetitle",
  text: "oplata-text",
  accordion: "oplata-accordion",
  toggle: "oplata-toggle",
  toggleOpen: "is-open",
  toggleControl: "oplata-toggle-control",
  toggleLabel: "oplata-toggle-label",
  toggleContent: "oplata-toggle-content",
};

function Oplata() {
  return <WpPage slug="oplata" crumbLabel="Оплата" path="/Oplata" classes={OPLATA_CLASSES} />;
}

export default Oplata;
