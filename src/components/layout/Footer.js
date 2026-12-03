import { Link } from 'react-router-dom';
import Icon from '../common/Icon';

const SELLER_URL = process.env.REACT_APP_SELLER_URL || '#';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link to="/" className="brand brand-light">
            <span className="brand-mark"><Icon name="bag" size={20} stroke={2} /></span>
            <span className="brand-text"><strong>KU Mart</strong></span>
          </Link>
          <p>The safe marketplace for the Kenyatta University community. Buy, sell and swap with fellow students.</p>
          <span className="pill-outline">Pay with M-Pesa</span>
        </div>
        <div>
          <h4>Shop</h4>
          <Link to="/products?category=textbooks">Textbooks &amp; notes</Link>
          <Link to="/products?category=electronics">Electronics</Link>
          <Link to="/products?category=fashion">Fashion</Link>
          <Link to="/products?category=hostel">Hostel &amp; home</Link>
          <Link to="/products?category=services">Services</Link>
        </div>
        <div>
          <h4>Sell</h4>
          <Link to="/sell">Create a listing</Link>
          <a href={SELLER_URL}>Seller dashboard</a>
          <Link to="/help#sellers">Seller guidelines</Link>
          <Link to="/orders">My orders</Link>
        </div>
        <div>
          <h4>Support</h4>
          <Link to="/help">Help centre</Link>
          <Link to="/safety">Safety tips</Link>
          <Link to="/report">Report a listing</Link>
          <Link to="/contact">Contact us</Link>
        </div>
        <div>
          <h4>Account</h4>
          <Link to="/login">Sign in</Link>
          <Link to="/register">Join with student email</Link>
          <Link to="/account">My profile</Link>
          <Link to="/wishlist">Wishlist</Link>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© 2026 KU Mart. A student marketplace for the Kenyatta University community.</span>
        <span className="footer-legal">
          <Link to="/terms">Terms</Link><Link to="/privacy">Privacy</Link><Link to="/cookies">Cookies</Link>
        </span>
      </div>
    </footer>
  );
}
