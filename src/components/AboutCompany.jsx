import { Link } from "react-router";

function AboutCompany() {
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
                <Link to="/AboutCompany" title="О компании" aria-current="page">О компании</Link>
                <span className="ProductDetail-pagecrumbs-separator">»</span>
              </li>
             
            </ol>
          </nav>
        </div>
      </section>
 
    <section className="aboutPage">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-[51.2%_48.8%] items-center">
          <div className="aboutPage-media">
            <img
              src="https://www.tabilga.kg/wp-content/uploads/2026/06/ChatGPT-Image-9-мар.-2026-г.-16_16_37-1024x683.png"
              alt="TC Tabylga"
              width="1024"
              height="683"
              loading="lazy"
            />
          </div>

          <div className="aboutPage-info">
            <h1 className="aboutPage-title">TABYLGA</h1>
            <div className="aboutPage-text">
              <p>
                Trade complex "Tabylga" accommodates 500 boutiques of various goods for its customers. For the convenience of shopping there are two car parks, Namazkan, Halal-cafe, beauty salons, coffee shops, as well as delivery of all goods to your address.
              </p>
              <p>© KAAR LLC, KAAR LLC, 2019-2026</p>
            </div>
          </div>
        </div>
      </div>
    </section> 
      </>
  );
}

export default AboutCompany;
