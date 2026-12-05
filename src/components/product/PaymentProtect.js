import { Link } from 'react-router-dom';
import Icon from '../common/Icon';

const POINTS = [
  'You pay through M-Pesa and KU Mart holds the money.',
  'Inspect the item at the meetup, then tap Confirm received.',
  'The seller is paid only after you confirm. Problems? Open a dispute.',
];

export default function PaymentProtect() {
  return (
    <div className="pd-protect">
      <h3>How your payment is protected</h3>
      <ul>{POINTS.map((p) => <li key={p}><Icon name="check" size={18} stroke={2.4} /> {p}</li>)}</ul>
      <Link to="/safety" className="link-blue">Learn more about safe trading</Link>
    </div>
  );
}
