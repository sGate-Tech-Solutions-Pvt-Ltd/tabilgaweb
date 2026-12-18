import { Link } from "react-router";

function ForgotPassword() {
  return (
    <>
  <section className="Login">
        <div className="container">
       

          <div className="grid grid-cols-12">
           <div className="col-span-12 md:col-span-8 md:col-start-3 lg:col-span-6 lg:col-start-4">
             <h1 className="Login-title">Forgot Password</h1>

          
              <form className="Login-form" onSubmit={(event) => event.preventDefault()}>
                <div className="Login-field">
                  <label>
                   Имя пользователя или email<span>*</span>
                  </label>
                  <input type="text" />
                </div>

             

                <div className="Login-actions">
               
                  <button type="submit" className="Login-button">
                   Получить новый пароль
                  </button>
                </div>

                <p className="Login-lost">
                  <Link to="/Login">Log in</Link>
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

    </>
  );
}

export default ForgotPassword;
