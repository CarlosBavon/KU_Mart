import { Link } from 'react-router-dom';
import Icon from './Icon';
import { formatKsh } from '../../utils/format';

export default function ListingCard({ item, compact = false }) {
  return (
    <Link to={`/products/${item.id}`} className={`lcard${compact ? ' lcard-compact' : ''}`}>
      <div className={`lcard-img tone-${item.tone}`}>
        <span className="lcard-badge">{item.condition}</span>
        <button type="button" className="lcard-heart" aria-label="Save to wishlist"
          onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}>
          <Icon name="heart" size={18} />
        </button>
        <Icon name={item.icon} size={compact ? 44 : 52} stroke={1.6} className="lcard-icon" />
      </div>
      <div className="lcard-body">
        <h3 className="lcard-title">{item.title}</h3>
        <div className="lcard-price">{formatKsh(item.price)}</div>
        <div className="lcard-seller">
          <span className="avatar-sm">{item.seller[0]}</span>
          <span>{item.seller} · {item.faculty}</span>
          <Icon name="check" size={14} stroke={2.4} className="verified" />
        </div>
        <div className="lcard-meta">{item.place} · {item.ago}</div>
      </div>
    </Link>
  );
}
