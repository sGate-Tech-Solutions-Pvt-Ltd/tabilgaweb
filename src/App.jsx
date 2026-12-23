import { Route, Routes } from 'react-router'
import MainLayout from './layouts/MainLayout.jsx'
import Home from './pages/Home.jsx'
import TagProducts from './pages/TagProducts.jsx'
import ProductDetails from "./cart/ProductDetails.jsx";
import Checkout from "./cart/Checkout.jsx";
import Login from "./account/Login.jsx";
import ForgotPassword from "./account/ForgotPassword.jsx";
import Refrigerators from "./components/Refrigerators.jsx";
import Mebel from "./components/Mebel.jsx";
import Charity from "./components/Charity.jsx";
import CharityDetails from "./components/CharityDetails.jsx";
import AboutCompany from "./components/AboutCompany.jsx";
import Dostavka from "./components/Dostavka.jsx";
import Tseny from "./components/Tseny.jsx";
import Oplata from "./components/Oplata.jsx";
import Kontakty from "./components/Kontakty.jsx";
import Arenda from "./components/Arenda.jsx";
import Lotereya from "./components/Lotereya.jsx";
import LotereyaDetails from "./components/LotereyaDetails.jsx";
import SearchPage from "./components/SearchPage.jsx";
import Loader from "./components/Loader.jsx";


import CategoryPage, { CategoryByPath } from "./pages/CategoryPage.jsx";
import { BlogSearch } from "./pages/BlogPage.jsx";

import './App.css'

function App() {
  return (
    <Routes> 
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="product-details" element={<ProductDetails />} />
        <Route path="checkout" element={<Checkout />} />
        <Route path="login" element={<Login />} />
        <Route path="forgot-password" element={<ForgotPassword />} />
        <Route path="dvuhkamernye-holodilniki" element={<Refrigerators />} />
        <Route path="catalog/:tagId" element={<TagProducts />} />
 <Route path="Mebel" element={<Mebel />} />
 <Route path="Charity" element={<Charity />} />
  <Route path="CharityDetails" element={<CharityDetails />} />
  <Route path="AboutCompany" element={<AboutCompany />} />
 
  <Route path="Dostavka" element={<Dostavka />} />

  <Route path="Tseny" element={<Tseny />} />
  <Route path="Oplata" element={<Oplata />} />
  <Route path="kontakty" element={<Kontakty />} />
  <Route path="arenda" element={<Arenda />} />
  <Route path="Lotereya" element={<Lotereya />} />
  <Route path="LotereyaDetails" element={<LotereyaDetails />} />
  <Route path="SearchPage" element={<SearchPage />} />
  



        <Route path="category/:id" element={<CategoryPage />} />
        <Route path="tag/:id" element={<CategoryPage type="tag" />} />
        {/* blog search (sidebar of blog pages and posts) */}
        <Route path="blog-search" element={<BlogSearch />} />
        {/* /dvuhkamernye-holodilniki stays on main's Refrigerators page; dynamic version: /category/52 */}
        {/* tabilga.kg URLs: /stiralnyye-mashiny/, /tehnika-kuhni/gazovyye-plity/, /<product-slug>/ ... (keep last) */}
        <Route path="*" element={<CategoryByPath />} />
      </Route>
            <Route path="Loader" element={<Loader />} />  
    </Routes>
    
  )
}

export default App
