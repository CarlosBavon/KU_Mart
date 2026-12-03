import { useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import Icon from '../common/Icon';
import { HOME_CATEGORIES, NAV_LINKS } from '../../utils/homeData';

const SELLER_URL = process.env.REACT_APP_SELLER_URL || '#';

const initials = (name = '') => name.split(' ').filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase();

export default function Header() {
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const { count } = useCart();

  const submit = (e) => {
    e.preventDefault();
    const p = new URLSearchParams();
    if (q.trim()) p.set('search', q.trim());
    if (cat) p.set('category', cat);
    navigate(`/products${p.toString() ? `?${p}` : ''}`);
  };

  const isActive = (to) => location.pathname + location.search === to;

  return (
    <header className="site-header">
      <div className="topbar">
        <div className="container topbar-inner">
          <span>Verified Kenyatta University students only. Sign up with your student email.</span>
          <span className="topbar-links">
            <Link to="/safety">Safety tips</Link>
            <Link to="/help">Help centre</Link>
            <a href={SELLER_URL}>Seller dashboard</a>
          </span>
        </div>
      </div>

      <div className="container main-bar">
        <Link to="/" className="brand">
          <span className="brand-mark"><Icon name="bag" size={20} stroke={2} /></span>
          <span className="brand-text"><strong>KU Mart</strong><small>KENYATTA UNIVERSITY</small></span>
        </Link>

        <form className="searchbox" onSubmit={submit} role="search">
          <label className="select-wrap">
            <select value={cat} onChange={(e) => setCat(e.target.value)} aria-label="Category">
              <option value="">All categories</option>
              {HOME_CATEGORIES.map((c) => <option key={c.slug} value={c.slug}>{c.label}</option>)}
            </select>
            <Icon name="chevron" size={14} />
          </label>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search books, laptops, hostel items..." aria-label="Search" />
          <button type="submit" className="search-btn"><Icon name="search" size={16} stroke={2.2} /> Search</button>
        </form>

        <div className="actions">
          <Link to="/wishlist" className="action"><Icon name="heart" size={22} /><span>Wishlist</span></Link>
          <Link to="/messages" className="action"><Icon name="message" size={22} /><span>Messages</span></Link>
          <Link to="/cart" className="action">
            <span className="action-ico"><Icon name="cart" size={22} />{count > 0 && <b className="cart-badge">{count}</b>}</span>
            <span>Cart</span>
          </Link>
          {user ? (
            <Link to="/account" className="user-chip">
              <span className="avatar">{initials(user.fullName)}</span>
              <span className="user-text"><small>Hello</small><strong>{user.fullName?.split(' ')[0]}</strong></span>
            </Link>
          ) : (
            <Link to="/login" className="user-chip">
              <span className="avatar">?</span>
              <span className="user-text"><small>Welcome</small><strong>Sign in</strong></span>
            </Link>
          )}
          <Link to="/sell" className="btn btn-gold sell-btn"><Icon name="plus" size={18} stroke={2.4} /> Sell an item</Link>
        </div>
      </div>

      <nav className="catnav">
        <div className="container catnav-inner">
          <NavLink to="/" end className={({ isActive: a }) => (a ? 'active' : '')}>Home</NavLink>
          {NAV_LINKS.map((l) => (
            <Link key={l.label} to={l.to} className={isActive(l.to) ? 'active' : ''}>{l.label}</Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
