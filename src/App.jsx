import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { CartProvider } from "./pages/Context/CartContext";


import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScroolToTop from "./components/ScroolToTop";


// Pages

import Login from "./pages/Login";


import Home from "./pages/HomePages/Home"
import MainProduct from "./pages/MoreProductPages/MainProduct"
import ProductDetails from "./pages/MoreProductPages/ProductDetails"
import Cart from "./pages/MoreProductPages/Cart";
import Order from "./pages/Account/Order";
import MyProfile from "./pages/Account/MyProfile";
import ASWishlist from "./pages/ASAccountPages/ASWishlist";
import Checkout from "./pages/MoreProductPages/Checkout"
import PaymentMethod from "./pages/MoreProductPages/PaymentMethod";



import "./App.css";







function App() {
    return (
        <CartProvider>
            <BrowserRouter>
                <ScroolToTop />
                <Navbar />
                <Toaster position="bottom-center-25" reverseOrder={false} />
                <Routes>

                   

                    

                    {/* Login */}
                    <Route path="/login" element={<Login />} />




                    <Route path="/" element={<Home />} />
                    <Route path="/category/:productId" element={<MainProduct />} />
                    <Route path="/item/:id" element={<ProductDetails />} />
                    <Route path="/cart" element={<Cart />} />
                    <Route path="/orders" element={<Order />} />
                    <Route path="/profile" element={<MyProfile />} />
                    <Route path="/wishlist" element={<ASWishlist />} />
                    <Route path="/checkout" element={<Checkout />} />
                    <Route path="/paymentmethod" element={<PaymentMethod />} />

                </Routes>
                <Footer />
            </BrowserRouter>
        </CartProvider>
    )
}
export default App;
