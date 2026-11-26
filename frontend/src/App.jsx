import { useState } from "react";
import { Route, Routes } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import Home from "./pages/Home.jsx";
import Products from "./pages/Products.jsx";
import ProductDetail from "./pages/ProductDetail.jsx";
import Cart from "./pages/Cart.jsx";
import Wishlist from "./pages/Wishlist.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import ManageProducts from "./pages/ManageProducts.jsx";
import ManageUsers from "./pages/ManageUsers.jsx";
import ManageOrders from "./pages/ManageOrders.jsx";

const App = () => {
  // Cart and wishlist live here as plain useState, passed down as props.
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  const addToCart = (product) => {
    setCart((current) => {
      const found = current.find((item) => item._id === product._id);
      if (found) {
        return current.map((item) => item._id === product._id
          ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...current, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id, change) => {
    setCart((current) => current
      .map((item) => item._id === id ? { ...item, quantity: item.quantity + change } : item)
      .filter((item) => item.quantity > 0));
  };

  const removeFromCart = (id) => setCart((current) => current.filter((item) => item._id !== id));
  const completePurchase = () => setCart([]);

  const toggleWishlist = (id) => setWishlist((current) => current.includes(id)
    ? current.filter((item) => item !== id)
    : [...current, id]);

  return (
    <Routes>
      <Route path="/" element={<Home cart={cart} wishlist={wishlist} toggleWishlist={toggleWishlist} />} />
      <Route path="/products" element={<Products cart={cart} wishlist={wishlist} toggleWishlist={toggleWishlist} />} />
      <Route path="/product/:id" element={<ProductDetail cart={cart} addToCart={addToCart} wishlist={wishlist} toggleWishlist={toggleWishlist} />} />
      <Route path="/cart" element={<Cart cart={cart} removeFromCart={removeFromCart} updateQuantity={updateQuantity} onPurchaseComplete={completePurchase} wishlist={wishlist} />} />
      <Route path="/wishlist" element={<Wishlist cart={cart} wishlist={wishlist} toggleWishlist={toggleWishlist} />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/admin/products" element={<ProtectedRoute adminOnly><ManageProducts cart={cart} wishlist={wishlist} /></ProtectedRoute>} />
      <Route path="/admin/users" element={<ProtectedRoute adminOnly><ManageUsers cart={cart} wishlist={wishlist} /></ProtectedRoute>} />
      <Route path="/admin/orders" element={<ProtectedRoute adminOnly><ManageOrders cart={cart} wishlist={wishlist} /></ProtectedRoute>} />
    </Routes>
  );
};

export default App;
