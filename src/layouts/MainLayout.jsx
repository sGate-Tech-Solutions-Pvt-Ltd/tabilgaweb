import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import Footer from '../components/Footer.jsx'
import Header from '../components/Header.jsx'

import "../../public/css/style.css"
import "../../public/css/animation.css"
import "../../public/css/responsive.css"

function MainLayout() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname])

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
