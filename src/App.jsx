import { Route, Routes } from 'react-router'
import MainLayout from './layouts/MainLayout.jsx'
import Home from './pages/Home.jsx'
import TagProducts from './pages/TagProducts.jsx'
import ProductDetails from "./cart/ProductDetails.jsx";
import Checkout from "./cart/Checkout.jsx";
import Login from "./account/Login.jsx";
import ForgotPassword from "./account/ForgotPassword.jsx";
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
        {/* old URL kept working: 52 = fridges category (dynamic page, brand logos link to brand pages) */}
        <Route path="dvuhkamernye-holodilniki" element={<CategoryPage id={52} />} />
        <Route path="catalog/:tagId" element={<TagProducts />} />
 {/* /mebel/ = dynamic furniture category, as on prajjal_ui and tabilga.kg (Mebel.jsx kept, not routed) */}
 <Route path="Mebel" element={<CategoryByPath />} />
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
        {/* tabilga.kg URLs: /stiralnyye-mashiny/, /tehnika-kuhni/gazovyye-plity/, /<product-slug>/ ... (keep last) */}
        <Route path="*" element={<CategoryByPath />} />
      </Route>
    </Routes>
  )
}

export default App
