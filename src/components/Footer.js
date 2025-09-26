import React from "react";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>About Us</h3>
          <ul>
            <li>
              <a href="#products">Products</a>
            </li>
            <li>
              <a href="#wishlist">Wishlist</a>
            </li>
            <li>
              <a href="#contact">Contact</a>
            </li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Order & Shipping</h3>
          <ul>
            <li>
              <a href="#shipping">Shipping</a>
            </li>
            <li>
              <a href="#customer-service">Customer Service</a>
            </li>
            <li>
              <a href="#delivery">Delivery</a>
            </li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Legal</h3>
          <ul>
            <li>
              <a href="#terms">Terms & Conditions</a>
            </li>
            <li>
              <a href="#privacy">Privacy Policy</a>
            </li>
            <li>
              <a href="#payment">Payment</a>
            </li>
            <li>
              <a href="#address">Address</a>
            </li>
          </ul>
        </div>
      </div>
      <p style={{ marginTop: "2rem" }}>Copyright @ 2023 Ascend.</p>
    </footer>
  );
};

export default Footer;
