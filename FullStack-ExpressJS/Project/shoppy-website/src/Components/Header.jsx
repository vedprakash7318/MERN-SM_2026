
import React, { useState } from "react";
import { FaShoppingCart } from "react-icons/fa";
import "./CSS/Header.css";

const Header = () => {
  const [token] = useState(() => sessionStorage.getItem("token"));
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="header">
      <div className="header-container">

        {/* Logo */}
        <a href="/" className="logo" onClick={closeMenu}>
          <span className="logo-icon">S</span>
          <span>Shoppy</span>
        </a>

        {/* Single Navigation Menu */}
        <nav className={`nav-menu ${menuOpen ? "active" : ""}`}>

          <a href="/" onClick={closeMenu}>Home</a>
          <a href="/about" onClick={closeMenu}>About</a>
          <a href="/contact" onClick={closeMenu}>Contact</a>
          <a href="/product" onClick={closeMenu}>Product</a>

          {/* Cart */}
          <a href="/cart" className="cart-btn" onClick={closeMenu}>
            <FaShoppingCart />
            <span className="cart-label">Cart</span>
            <span className="cart-count">0</span>
          </a>

          {/* Authentication */}
          {token ? (
            <a href="/profile" className="profile-btn" onClick={closeMenu}>
              Profile
            </a>
          ) : (
            <>
              <a href="/login" className="login-btn" onClick={closeMenu}>
                Login
              </a>

              <a href="/signup" className="signup-btn" onClick={closeMenu}>
                Sign Up
              </a>
            </>
          )}

        </nav>

        {/* Hamburger */}
        <button
          type="button"
          className={`menu-toggle ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

      </div>
    </header>
  );
};

export default Header;
