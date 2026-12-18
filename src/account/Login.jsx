import { Link } from "react-router";

function Login() {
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
                <Link to="/login" title="My account" aria-current="page">
                  My account
                </Link>
                <span className="ProductDetail-pagecrumbs-separator">»</span>
              </li>
            </ol>
          </nav>
        </div>
      </section>

      <section className="Login">
        <div className="container">
          <div className="grid grid-cols-12">
            <div className="col-span-12 md:col-span-8 md:col-start-3 lg:col-span-6 lg:col-start-4">
              <h1 className="Login-title">My account</h1>

              <form className="Login-form" onSubmit={(event) => event.preventDefault()}>
                <div className="Login-field">
                  <label>
                    Имя пользователя или Email&nbsp;<span>*</span>
                  </label>
                  <input type="text" />
                </div>

                <div className="Login-field">
                  <label>
                    Пароль&nbsp;<span>*</span>
                  </label>
                  <input type="password" />
                </div>


 <div className="Loginremember">
                    <input type="checkbox" />
                    <span className="ml-1">Запомнить меня</span>
                  </div>

                <div className="Login-actions">
                 
                  <button type="submit" className="Login-button">
                    Войти
                  </button>
                </div>

                <p className="Login-lost">
                  <Link to="/forgot-password">Забыли свой пароль?</Link>
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Login;
