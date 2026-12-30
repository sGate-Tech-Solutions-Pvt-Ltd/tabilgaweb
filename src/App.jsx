import { Route, Routes, useParams, useSearchParams } from 'react-router'
import MainLayout from './layouts/MainLayout.jsx'
import Home from './pages/Home.jsx'
import TagProducts from './pages/TagProducts.jsx'
import ProductDetails from "./cart/ProductDetails.jsx";
import Checkout from "./cart/Checkout.jsx";
import Cart from "./cart/Cart.jsx";
import Login from "./account/Login.jsx";
import ForgotPassword from "./account/ForgotPassword.jsx";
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
import Loader from "./components/Loader.jsx";

import CategoryPage, { CategoryByPath } from "./pages/CategoryPage.jsx";
import { BlogSearch } from "./pages/BlogPage.jsx";
import { useApi } from "./api/woocommerce.js";
import { getPostBySlug } from "./api/wp.js";
import { productExists } from "./api/wordpress.js";

import './App.css'

// WP's search lives at the site root (/?s=...), not a dedicated path.
function HomeOrSearch() {
  const [searchParams] = useSearchParams();
  return searchParams.has("s") ? <SearchPage /> : <Home />;
}

// /:slug is shared by blog posts (lotereya, charity) and products/categories
// (/kuhonnyj-garnitur-gabrijella-new/, /stiralnyye-mashiny/), same as tabilga.kg.
// Product → product page; blog post → PostDetails; anything else → category.
function PostOrCategory() {
  const { slug } = useParams();
  const { data: kind } = useApi(async (signal) => {
    if (await productExists(slug, signal)) return "product";
    return getPostBySlug(slug).then(() => "post", () => "other");
  }, `slug-kind:${slug}`);

  if (!kind) return <Loader />;
  return kind === "post" ? <PostDetails /> : <CategoryByPath />;
}

// /:year/:month is a blog month archive only for real dates (/2026/12/);
// other two-part URLs are categories (/mebel/divany-i-sofy/).
function MonthOrCategory() {
  const { year, month } = useParams();
  return /^\d{4}$/.test(year) && /^\d{1,2}$/.test(month) ? <MonthArchive /> : <CategoryByPath />;
}

function App() {
  return (
    <Routes> 
      <Route element={<MainLayout />}>
        <Route index element={<HomeOrSearch />} />
        <Route path="page/:page" element={<HomeOrSearch />} />
        <Route path="product-details" element={<ProductDetails />} />
        <Route path="checkout" element={<Checkout />} />
        <Route path="cart" element={<Cart />} />
        <Route path="login" element={<Login />} />
        <Route path="forgot-password" element={<ForgotPassword />} />
        {/* old URL kept working: 52 = fridges category (dynamic page, brand logos link to brand pages) */}
        <Route path="dvuhkamernye-holodilniki" element={<CategoryPage id={52} />} />
        <Route path="catalog/:tagId" element={<TagProducts />} />
 {/* /mebel/ = dynamic furniture category, as on prajjal_ui and tabilga.kg (Mebel.jsx kept, not routed) */}
 <Route path="Mebel" element={<CategoryByPath />} />
 <Route path="charity" element={<Charity />} />
  <Route path="о-компании" element={<AboutCompany />} />

  <Route path="dostavka" element={<Dostavka />} />

  <Route path="tseny" element={<Tseny />} />
  <Route path="oplata" element={<Oplata />} />
  <Route path="kontakty" element={<Kontakty />} />
  <Route path="arenda" element={<Arenda />} />
  <Route path="lotereya" element={<Lotereya />} />
  <Route path="author/:slug" element={<AuthorPage />} />
  <Route path=":year/:month" element={<MonthOrCategory />} />
  <Route path="tag/:slug" element={<TagPosts />} />

        <Route path="category/:id" element={<CategoryPage />} />
        <Route path="product-tag/:id" element={<CategoryPage type="tag" />} />
        {/* blog search (sidebar of blog pages and posts) */}
        <Route path="blog-search" element={<BlogSearch />} />
        <Route path=":slug" element={<PostOrCategory />} />
        {/* tabilga.kg category/brand URLs: /tehnika-kuhni/.../indesit-.../ (keep last) */}
        <Route path="*" element={<CategoryByPath />} />
      </Route>
      <Route path="Loader" element={<Loader />} />
    </Routes>
  )
}

export default App
