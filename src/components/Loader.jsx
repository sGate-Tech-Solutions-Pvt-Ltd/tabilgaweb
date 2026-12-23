import { Link } from "react-router";
import loader from "../../public/images/loader.gif"

function Loader() {
  return (

    <>
         
 
    <section className="loaderpage">

        <div className="loaderMain">
          <div className="loaderbox">
           <figure><img src={loader}alt="loader" /></figure> 
           <p>Loading..</p>

          </div>

        
 
      </div>
    </section> 
      </>
  );
}

export default Loader;
