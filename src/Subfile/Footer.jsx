import { Link } from "react-router-dom"
import "./Footer.css"

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h2 className="footer-logo">
            BUY<span>ZELO</span>
          </h2>
          <p>
            Your one-stop online store for Men, Women, Kids, and Accessories.
            Quality products at the best prices.
          </p>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/shop">Shop</Link>
          <Link to="/category">Category</Link>
          <Link to="/wishlist">Wishlist</Link>
        </div>

        <div className="footer-section">
          <h3>Customer Care</h3>
          <span>Free Shipping</span>
          <span>Easy Exchange</span>
          <span>Cash on Delivery</span>
          <span>24/7 Support</span>
        </div>

        <div className="footer-section">
          <h3>Contact Us</h3>
          <span>Email: support@buyzelo.com</span>
          <span>Phone: +91 98765 43210</span>
          <span>India</span>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 Buyzelo. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
