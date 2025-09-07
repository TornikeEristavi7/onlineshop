import React from "react";
import { Link, NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar({ cartCount = 0, onLogout }) {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">MyWebsite</Link>
      <ul className="nav-links">
        <li>
          <NavLink to="/" end className={({ isActive }) => isActive ? "active nav-item" : "nav-item"}>
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/products" className={({ isActive }) => isActive ? "active nav-item" : "nav-item"}>
            Product List
          </NavLink>
        </li>
        <li>
          <NavLink to="/add-product" className={({ isActive }) => isActive ? "active nav-item" : "nav-item"}>
            Add Product
          </NavLink>
        </li>
        <li>
          <NavLink to="/profile" className={({ isActive }) => isActive ? "active nav-item" : "nav-item"}>
            My Profile
          </NavLink>
        </li>
        <li>
          <NavLink to="/cart" className={({ isActive }) => isActive ? "active nav-item" : "nav-item"}>
            🛒 Cart ({cartCount})
          </NavLink>
        </li>
      </ul>
      {onLogout && <button className="logout-btn" onClick={onLogout}>Logout</button>}
    </nav>
  );
}

export default Navbar;
