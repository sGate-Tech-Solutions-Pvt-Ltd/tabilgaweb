import { Route, Routes } from 'react-router'
import MainLayout from './layouts/MainLayout.jsx'
import Home from './pages/Home.jsx'
import ProductDetails from "./cart/ProductDetails.jsx";
import Checkout from "./cart/Checkout.jsx";
import Login from "./account/Login.jsx";
import ForgotPassword from "./account/ForgotPassword.jsx";
import CategoryPage from "./pages/CategoryPage.jsx";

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
        {/* old URL kept working: 52 = fridges category */}
        <Route path="dvuhkamernye-holodilniki" element={<CategoryPage id={52} />} />
      </Route>
    </Routes>
  )
}

export default App
