import { Outlet } from 'react-router'
import Footer from '../components/Footer.jsx'
import Header from '../components/Header.jsx'

import "../../public/css/style.css"
import "../../public/css/animation.css"
import "../../public/css/responsive.css"

function MainLayout() {
  return (
    <>
      <Header />
      <main className="site-main">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}

export default MainLayout
