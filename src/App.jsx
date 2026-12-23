import { Route, Routes, useSearchParams } from 'react-router'
import MainLayout from './layouts/MainLayout.jsx'
import Home from './pages/Home.jsx'
import TagProducts from './pages/TagProducts.jsx'
import ProductDetails from "./cart/ProductDetails.jsx";
import Checkout from "./cart/Checkout.jsx";
import Login from "./account/Login.jsx";
import ForgotPassword from "./account/ForgotPassword.jsx";
import Mebel from "./components/Mebel.jsx";
import Charity from "./components/Charity.jsx";
import AboutCompany from "./components/AboutCompany.jsx";
import Dostavka from "./components/Dostavka.jsx";
import Tseny from "./components/Tseny.jsx";
import Oplata from "./components/Oplata.jsx";
import Kontakty from "./components/Kontakty.jsx";
import Arenda from "./components/Arenda.jsx";
import Lotereya from "./components/Lotereya.jsx";
import PostDetails from "./components/PostDetails.jsx";
import AuthorPage from "./components/AuthorPage.jsx";
import MonthArchive from "./components/MonthArchive.jsx";
import TagPosts from "./components/TagPosts.jsx";
import SearchPage from "./components/SearchPage.jsx";

import CategoryPage, { CategoryByPath } from "./pages/CategoryPage.jsx";
import { BlogSearch } from "./pages/BlogPage.jsx";

import './App.css'

// WP's search lives at the site root (/?s=...), not a dedicated path.
function HomeOrSearch() {
  const [searchParams] = useSearchParams();
  return searchParams.has("s") ? <SearchPage /> : <Home />;
}

function App() {
  return (
    <Routes> 
      <Route element={<MainLayout />}>
        <Route index element={<HomeOrSearch />} />
        <Route path="page/:page" element={<HomeOrSearch />} />
        <Route path="product-details" element={<ProductDetails />} />
        <Route path="checkout" element={<Checkout />} />
        <Route path="login" element={<Login />} />
        <Route path="forgot-password" element={<ForgotPassword />} />
        {/* old URL kept working: 52 = fridges category (dynamic page, brand logos link to brand pages) */}
        <Route path="dvuhkamernye-holodilniki" element={<CategoryPage id={52} />} />
        <Route path="catalog/:tagId" element={<TagProducts />} />
 <Route path="Mebel" element={<Mebel />} />
 <Route path="Charity" element={<Charity />} />
  <Route path="AboutCompany" element={<AboutCompany />} />
 
  <Route path="Dostavka" element={<Dostavka />} />

  <Route path="Tseny" element={<Tseny />} />
  <Route path="Oplata" element={<Oplata />} />
  <Route path="kontakty" element={<Kontakty />} />
  <Route path="arenda" element={<Arenda />} />
  <Route path="Lotereya" element={<Lotereya />} />
  <Route path="author/:slug" element={<AuthorPage />} />
  <Route path=":year/:month" element={<MonthArchive />} />
  <Route path="tag/:slug" element={<TagPosts />} />

        <Route path="category/:id" element={<CategoryPage />} />
        <Route path="product-tag/:id" element={<CategoryPage type="tag" />} />
        {/* /dvuhkamernye-holodilniki stays on main's Refrigerators page; dynamic version: /category/52 */}
        <Route path=":slug" element={<PostDetails />} />
      </Route>
    </Routes>
  )
}

export default App
