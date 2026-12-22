import { Route, Routes } from 'react-router'
import MainLayout from './layouts/MainLayout.jsx'
import Home from './pages/Home.jsx'
import ProductDetails from "./cart/ProductDetails.jsx";
import Checkout from "./cart/Checkout.jsx";
import Login from "./account/Login.jsx";
import ForgotPassword from "./account/ForgotPassword.jsx";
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
        <Route path="category/:id" element={<CategoryPage />} />
        <Route path="tag/:id" element={<CategoryPage type="tag" />} />
        {/* blog search (sidebar of /charity/, /lotereya/ and posts) */}
        <Route path="blog-search" element={<BlogSearch />} />
        {/* old URL kept working: 52 = fridges category */}
        <Route path="dvuhkamernye-holodilniki" element={<CategoryPage id={52} />} />
        {/* tabilga.kg URLs: /stiralnyye-mashiny/, /tehnika-kuhni/gazovyye-plity/, ... (keep last) */}
        <Route path="*" element={<CategoryByPath />} />
      </Route>
    </Routes>
  )
}

export default App
