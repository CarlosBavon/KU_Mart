import { Link } from 'react-router-dom';
import Icon from '../common/Icon';

export default function MeetupCard({ meetup, productId }) {
  return (
    <aside className="pd-card pd-meetup">
      <h2>Suggested meetup</h2>
      <div className="pd-map"><Icon name="pin" size={44} stroke={1.7} /></div>
      <h3>{meetup.name}</h3>
      <p className="muted">{meetup.note}</p>
      <Link to="/safety#meetup-points" className="btn btn-outline-dark btn-block">See all safe points</Link>
      <Link to={`/report?type=listing&id=${productId}`} className="pd-report"><Icon name="flag" size={18} /> Report this listing</Link>
    </aside>
  );
}
