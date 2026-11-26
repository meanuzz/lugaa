import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="site-footer">
    <div className="container footer-grid">
      <div>
        <div className="brand footer-brand">Lugaa</div>
        <p className="muted">Nepal's Premium Fashion Destination. Discover the latest trends from top local and international brands.</p>
      </div>
      <div>
        <h4>Online Shopping</h4>
        <Link to="/products?category=Men">Men</Link>
        <Link to="/products?category=Women">Women</Link>
        <Link to="/products?category=Kids">Kids</Link>
      </div>
      <div>
        <h4>Customer Policies</h4>
        <span>Contact Us</span>
        <span>FAQ</span>
        <span>Terms & Conditions</span>
        <span>Shipping</span>
      </div>
      <div>
        <h4>Keep in touch</h4>
        <div className="socials"><span>f</span><span>X</span><span>◎</span><span>in</span></div>
        <h4>We Accept</h4>
        <div className="payments"><span>VISA</span><span>MC</span><span>eSewa</span><span>Khalti</span></div>
      </div>
    </div>
    <div className="container footer-bottom">
      <span>© 2026 www.lugaa.com.np. All rights reserved.</span>
      <span>Designed with ♥ for Nepal</span>
    </div>
  </footer>
);

export default Footer;
