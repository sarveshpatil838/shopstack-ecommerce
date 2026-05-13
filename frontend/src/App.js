import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CartProvider, useCart } from './context/CartContext';
import Products from './pages/Products';
import Cart from './pages/Cart';
import Orders from './pages/Orders';
import { Login, Register } from './pages/Auth';
import './App.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { itemCount } = useCart();

  return (
    <nav className="navbar">
      <Link to="/" className="brand">🛍 ShopStack</Link>
      <div className="nav-links">
        <Link to="/products">Products</Link>
        {user && <Link to="/orders">Orders</Link>}
        {user ? (
          <>
            <Link to="/cart" className="cart-link">
              Cart {itemCount > 0 && <span className="cart-badge">{itemCount}</span>}
            </Link>
            <span className="user-name">Hi, {user.first_name || user.username}</span>
            <button className="logout-btn" onClick={logout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register" className="register-link">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <div className="loading">Loading...</div>;
  return user ? children : <Navigate to="/login" />;
};

const App = () => (
  <Router>
    <AuthProvider>
      <CartProvider>
        <div className="app">
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Navigate to="/products" />} />
              <Route path="/products" element={<Products />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/cart" element={<ProtectedRoute><Cart /></ProtectedRoute>} />
              <Route path="/orders" element={<ProtectedRoute><Orders /></ProtectedRoute>} />
            </Routes>
          </main>
        </div>
      </CartProvider>
    </AuthProvider>
  </Router>
);

export default App;
