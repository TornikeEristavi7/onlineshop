// src/app/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// Components
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Footer from "../components/Footer";

// Auth Feature
import AuthPage from "../features/auth/components/AuthPage";
import MyProfile from "../features/auth/components/MyProfile";
import { useAuth } from "../features/auth/hooks/useAuth";

// Products Feature
import ProductList from "../features/products/components/ProductList";
import ProductDetail from "../features/products/components/ProductDetail";
import AddProduct from "../features/products/components/AddProduct";
import { useProducts } from "../features/products/hooks/useProducts";

// Cart Feature
import Cart from "../features/cart/components/Cart";
import { useCart } from "../features/cart/hooks/useCart";

function App() {
  const { user, setUser, logout, loading } = useAuth();
  const { products, addProduct } = useProducts();
  const { cartItems, addToCart, removeFromCart } = useCart();

  const handleLogin = (loggedUser) => {
    setUser(loggedUser);
  };

  if (loading) return null; // prevent flash

  return (
    <>
      {user && <Navbar cartCount={cartItems.length} onLogout={logout} />}
      <Routes>
        {!user ? (
          <Route path="*" element={<AuthPage onLogin={handleLogin} />} />
        ) : (
          <>
            <Route path="/" element={<Hero />} />
            <Route
              path="/products"
              element={<ProductList products={products} addToCart={addToCart} />}
            />
            <Route
              path="/products/:id"
              element={<ProductDetail products={products} addToCart={addToCart} />}
            />
            <Route path="/add-product" element={<AddProduct onAdd={addProduct} />} />
            <Route path="/profile" element={<MyProfile user={user} onLogout={logout} />} />
            <Route
              path="/cart"
              element={<Cart cartItems={cartItems} removeFromCart={removeFromCart} />}
            />
            <Route path="*" element={<Navigate to="/" />} />
          </>
        )}
      </Routes>
      {user && <Footer />}
    </>
  );
}

export default function AppWrapper() {
  return (
    <Router>
      <App />
    </Router>
  );
}
