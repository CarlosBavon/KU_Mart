import Logo from '../common/Logo';
import Icon from '../common/Icon';

const POINTS = [
  'Every member is a verified KU student',
  'Payments held until you confirm receipt',
  'Meet at safe, busy campus points',
];

export default function AuthShell({ children }) {
  return (
    <div className="auth-page">
      <aside className="auth-side">
        <Logo light />
        <div className="auth-pitch">
          <h1>Your campus marketplace, built on trust.</h1>
          <ul>
            {POINTS.map((p) => (
              <li key={p}><Icon name="check" size={20} stroke={2.4} /> {p}</li>
            ))}
          </ul>
        </div>
        <p className="auth-note">Only for Kenyatta University students and staff.</p>
      </aside>
      <main className="auth-main">{children}</main>
    </div>
  );
}
