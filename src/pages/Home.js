import { Link } from 'react-router-dom';
import Icon from '../components/common/Icon';
import ListingCard from '../components/common/ListingCard';
import { FRESH_LISTINGS, HERO_LISTINGS, HOME_CATEGORIES, SAFETY_STEPS, TRUST_ITEMS } from '../utils/homeData';
import '../styles/home.css';

export default function Home() {
  const leftCol = [HERO_LISTINGS[0], HERO_LISTINGS[2]];
  const rightCol = [HERO_LISTINGS[1], HERO_LISTINGS[3]];

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-copy">
            <span className="hero-pill">For Kenyatta University students</span>
            <h1>Buy, sell and swap on campus, safely.</h1>
            <p>KU Mart is the marketplace for verified KU students. Pay by M-Pesa, meet at a campus safe point and only release payment when you have your item.</p>
            <div className="hero-btns">
              <Link to="/products" className="btn btn-gold btn-lg">Browse items</Link>
              <Link to="/sell" className="btn btn-ghost btn-lg">Start selling</Link>
            </div>
            <ul className="hero-checks">
              <li><Icon name="check" size={16} stroke={2.4} /> Verified students</li>
              <li><Icon name="check" size={16} stroke={2.4} /> M-Pesa payment hold</li>
              <li><Icon name="check" size={16} stroke={2.4} /> Campus meetup points</li>
            </ul>
          </div>
          <div className="hero-cards">
            <div className="hero-col hero-col-offset">{leftCol.map((i) => <ListingCard key={i.id} item={i} compact />)}</div>
            <div className="hero-col">{rightCol.map((i) => <ListingCard key={i.id} item={i} compact />)}</div>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="container section">
        <div className="section-head">
          <h2>Shop by category</h2>
          <Link to="/products" className="link-blue">View all</Link>
        </div>
        <div className="cat-grid">
          {HOME_CATEGORIES.map((c) => (
            <Link key={c.slug} to={`/products?category=${c.slug}`} className="cat-card">
              <span className={`cat-ico tone-${c.tone}`}><Icon name={c.icon} size={22} /></span>
              <span><strong>{c.label}</strong><small>{c.sub}</small></span>
            </Link>
          ))}
        </div>
      </section>

      {/* FRESH ON CAMPUS */}
      <section className="container section">
        <div className="section-head">
          <h2>Fresh on campus</h2>
          <Link to="/products?sort=newest" className="link-blue">See all new listings</Link>
        </div>
        <div className="listing-grid">
          {FRESH_LISTINGS.map((i, idx) => <ListingCard key={`${i.id}-${idx}`} item={i} />)}
        </div>
      </section>

      {/* SAFETY */}
      <section className="container section">
        <div className="safety card-lg">
          <h2>How KU Mart keeps you safe</h2>
          <p className="muted">Three simple steps for every trade.</p>
          <div className="steps">
            {SAFETY_STEPS.map((s) => (
              <div key={s.n} className="step">
                <span className="step-n">{s.n}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                {s.link && <Link to="/safety" className="link-blue">Read our safety tips</Link>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNERS */}
      <section className="container section">
        <div className="cta-grid">
          <div className="cta cta-dark">
            <h2>Clearing out at the end of semester?</h2>
            <p>List books, hostel items and gadgets in two minutes and sell them to freshers.</p>
            <Link to="/sell" className="btn btn-gold btn-lg">List an item</Link>
          </div>
          <div className="cta cta-light">
            <h2>Can’t find what you need?</h2>
            <p>Post a request and verified sellers on campus will message you with offers.</p>
            <Link to="/requests/new" className="btn btn-blue btn-lg">Post a request</Link>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="trust">
        <div className="container trust-grid">
          {TRUST_ITEMS.map((t) => (
            <div key={t.title} className="trust-item">
              <span className="trust-ico"><Icon name={t.icon} size={20} /></span>
              <span><strong>{t.title}</strong><small>{t.text}</small></span>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
