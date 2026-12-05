import { useMemo, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import Breadcrumb from '../components/common/Breadcrumb';
import Icon from '../components/common/Icon';
import ListingCard from '../components/common/ListingCard';
import ImageGallery from '../components/product/ImageGallery';
import SellerCard from '../components/product/SellerCard';
import PaymentProtect from '../components/product/PaymentProtect';
import MeetupCard from '../components/product/MeetupCard';
import { CATEGORY_META } from '../utils/browseData';
import { getProduct, getSimilar } from '../utils/productData';
import { formatKsh } from '../utils/format';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthed } = useAuth();
  const { addItem } = useCart();
  const product = useMemo(() => getProduct(id), [id]);
  const similar = useMemo(() => (product ? getSimilar(product) : []), [product]);

  const [saved, setSaved] = useState(false);
  const [busy, setBusy] = useState('');
  const [msg, setMsg] = useState(null); // { type: 'ok' | 'error', text }

  if (!product) {
    return (
      <div className="card-lg center empty">
        <h1>Listing not found</h1>
        <p className="muted">It may have been sold or removed.</p>
        <Link to="/products" className="btn btn-blue">Browse items</Link>
      </div>
    );
  }

  const needLogin = () => navigate('/login', { state: { from: location } });

  // Price and stock are re-checked by the API; the page never decides totals.
  const run = async (kind, after) => {
    if (!isAuthed) return needLogin();
    setBusy(kind); setMsg(null);
    try { await addItem(product.id, 1); after(); }
    catch (err) { setMsg({ type: 'error', text: err.message || 'Could not add this item. Please try again.' }); }
    finally { setBusy(''); }
  };

  const addToCart = () => run('cart', () => setMsg({ type: 'ok', text: 'Added to your cart.' }));
  const buyNow = () => run('buy', () => navigate('/checkout'));
  const message = () => (isAuthed ? navigate(`/messages?product=${product.id}`) : needLogin());

  const cat = CATEGORY_META[product.category];
  const crumbs = [
    { label: 'Home', to: '/' },
    { label: cat?.label || 'All categories', to: `/products?category=${product.category}` },
    { label: product.title.split(',')[0] },
  ];

  return (
    <>
      <Breadcrumb items={crumbs} />

      <section className="pd-top">
        <ImageGallery images={product.images} icon={product.icon} badge={product.conditionLabel} alt={product.title} />

        <div className="pd-info">
          <p className="pd-listed">{product.listed}</p>
          <h1 className="pd-title">{product.fullTitle}</h1>
          <div className="pd-price-row">
            <span className="pd-price">{formatKsh(product.price)}</span>
            {product.negotiable && <span className="pd-nego">Price negotiable</span>}
          </div>

          {msg && <div className={`alert alert-${msg.type}`} role={msg.type === 'error' ? 'alert' : 'status'}>
            {msg.text} {msg.type === 'ok' && <Link to="/cart" className="link-blue">View cart</Link>}
          </div>}

          <button type="button" className="btn btn-gold btn-block btn-xl" onClick={buyNow} disabled={!!busy}>
            <Icon name="lock" size={18} stroke={2.2} /> {busy === 'buy' ? 'Please wait…' : 'Buy with M-Pesa hold'}
          </button>
          <div className="pd-actions">
            <button type="button" className="btn btn-blue btn-xl" onClick={addToCart} disabled={!!busy}>{busy === 'cart' ? 'Adding…' : 'Add to cart'}</button>
            <button type="button" className="btn btn-outline-dark btn-xl" onClick={message}>Message seller</button>
            <button type="button" className={`pd-heart${saved ? ' on' : ''}`} onClick={() => (isAuthed ? setSaved((s) => !s) : needLogin())}
              aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'} aria-pressed={saved}>
              <Icon name="heart" size={22} />
            </button>
          </div>

          <SellerCard seller={product.sellerInfo} storeId={product.id} />
          <PaymentProtect />
        </div>
      </section>

      <section className="pd-body">
        <div className="pd-card pd-desc">
          <h2>Description</h2>
          <p>{product.description}</p>
          <h2 className="pd-h2-gap">Details</h2>
          <dl className="pd-specs">
            {product.details.map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
        </div>
        <MeetupCard meetup={product.meetup} productId={product.id} />
      </section>

      {similar.length > 0 && (
        <section className="pd-similar">
          <h2>Similar items</h2>
          <div className="pd-similar-grid">{similar.map((i) => <ListingCard key={i.id} item={i} />)}</div>
        </section>
      )}
    </>
  );
}
