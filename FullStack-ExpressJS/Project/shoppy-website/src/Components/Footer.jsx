
import React from "react";
import "./CSS/Footer.css";

const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Company Information */}
        <div className="footer-about">
          <h2 className="footer-logo">
            <span>S</span> Shoppy
          </h2>

          <p>
            Your one-stop destination for shopping.
            Discover quality products at amazing prices.
            Shop smarter, shop better with Shoppy.
          </p>

          <div className="social-links">
            <a href="https://facebook.com" aria-label="Facebook">f</a>
            <a href="https://instagram.com" aria-label="Instagram">◎</a>
            <a href="https://twitter.com" aria-label="Twitter">𝕏</a>
            <a href="https://linkedin.com" aria-label="LinkedIn">in</a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="/">Home</a>
          <a href="/about">About Us</a>
          <a href="/product">Products</a>
          <a href="/contact">Contact Us</a>
        </div>

        {/* Customer Support */}
        <div className="footer-links">
          <h3>Customer Support</h3>
          <a href="/help">Help Center</a>
          <a href="/faq">FAQs</a>
          <a href="/privacy">Privacy Policy</a>
          <a href="/terms">Terms & Conditions</a>
        </div>

        {/* Contact Information */}
        <div className="footer-contact">
          <h3>Contact Us</h3>

          <p>
            <span>📍</span> India
          </p>

          <p>
            <span>📧</span> support@shoppy.com
          </p>

          <p>
            <span>📞</span> +91 9876543210
          </p>
        </div>

      </div>

      {/* Bottom Footer */}
      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Shoppy.
          All Rights Reserved.
        </p>

        <p>Designed with care by Shoppy</p>
      </div>

    </footer>
  );
};

export default Footer;
