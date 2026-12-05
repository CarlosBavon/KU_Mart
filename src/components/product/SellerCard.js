import { Link } from 'react-router-dom';
import Icon from '../common/Icon';

export default function SellerCard({ seller, storeId }) {
  const initials = seller.name.split(' ').map((w) => w[0]).join('').replace('.', '').slice(0, 2).toUpperCase();
  return (
    <div className="pd-seller">
      <span className="pd-seller-av">{initials}</span>
      <div className="pd-seller-info">
        <strong>{seller.name}</strong>
        <span>{seller.school} · {seller.year}</span>
        <span className="pd-verified"><Icon name="check" size={14} stroke={2.6} /> Verified student email · Member since {seller.since}</span>
      </div>
      <Link to={`/stores/${storeId}`} className="link-blue">View shop</Link>
    </div>
  );
}
