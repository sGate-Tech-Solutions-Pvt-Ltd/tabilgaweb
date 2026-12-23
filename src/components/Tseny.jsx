import { Link } from "react-router";

function Tseny() {
  return (
    <>
      <section className="pagecrumbsMain">
        <div className="container">
          <nav className="ProductDetail-pagecrumbs" aria-label="breadcrumbs">
            <ol>
              <li>
                <Link to="/" title="Табылга">Табылга</Link>
                <span className="ProductDetail-pagecrumbs-separator">»</span>
              </li>
              <li>
                <Link to="/Tseny" title="Цены" aria-current="page">Цены</Link>
                <span className="ProductDetail-pagecrumbs-separator">»</span>
              </li>
            </ol>
          </nav>
        </div>
      </section>

      <section className="tseny">
        <div className="container">
          <div className="grid grid-cols-1 gap-10">
            <header className="tseny-header">
              <h1 className="pagetitle">Цены</h1>
            </header>

            <p className="tseny-notice">
              <strong>
                Табылга соода борборуна келээрден мурда бизде болгон таварлардын бар жогун байланышып алып келиниздер.
                <br />
                Перед покупкой пожалуйста уточняйте цену и наличие товара на месте.
              </strong>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export default Tseny;
