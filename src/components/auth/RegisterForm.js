import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authApi } from '../../api/auth';
import { apiFieldErrors, normalizePhone, passwordChecks, passwordScore, validateRegister } from '../../utils/validators';
import Field from './Field';

const RULES = [
  ['length', '8+ characters'], ['upper', 'Uppercase letter'], ['lower', 'Lowercase letter'], ['number', 'A number'],
];

export default function RegisterForm() {
  const navigate = useNavigate();
  const [v, setV] = useState({ fullName: '', email: '', phone: '', password: '', confirm: '', terms: false });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setV({ ...v, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });
  const checks = passwordChecks(v.password);
  const score = passwordScore(v.password);

  const submit = async (e) => {
    e.preventDefault();
    const errs = validateRegister(v);
    setErrors(errs); setFormError('');
    if (Object.keys(errs).length) return;
    setBusy(true);
    try {
      const email = v.email.trim().toLowerCase();
      await authApi.register({ fullName: v.fullName.trim(), email, phone: normalizePhone(v.phone), password: v.password });
      navigate('/verify', { state: { email, reason: 'register' } });
    } catch (err) {
      const fe = apiFieldErrors(err);
      setErrors(fe);
      setFormError(err.errorCode === 'EMAIL_EXISTS' ? 'An account with this email already exists. Try signing in.' : Object.keys(fe).length ? 'Please fix the highlighted fields.' : err.message);
    } finally { setBusy(false); }
  };

  return (
    <form onSubmit={submit} noValidate>
      <h2 className="auth-title">Join KU Mart</h2>
      <p className="muted auth-sub">Create your account with your KU student email.</p>
      {formError && <div className="alert alert-error" role="alert">{formError}</div>}

      <Field id="r-name" label="Full name" autoComplete="name" placeholder="e.g. Wanjiru Kamau" value={v.fullName} onChange={set('fullName')} error={errors.fullName} />
      <Field id="r-email" label="Student email" type="email" autoComplete="email" placeholder="name@students.ku.ac.ke" value={v.email} onChange={set('email')} error={errors.email} />
      <Field id="r-phone" label="Phone (M-Pesa)" type="tel" autoComplete="tel" placeholder="0712 345 678" value={v.phone} onChange={set('phone')} error={errors.phone} />
      <Field id="r-pw" label="Password" type="password" autoComplete="new-password" placeholder="Create a password" value={v.password} onChange={set('password')} error={errors.password} />
      {v.password && (
        <div className="pw-meter" aria-live="polite">
          <div className={`bars s${score}`}><i /><i /><i /><i /></div>
          <ul>{RULES.map(([k, t]) => <li key={k} className={checks[k] ? 'ok' : ''}>{t}</li>)}</ul>
        </div>
      )}
      <Field id="r-confirm" label="Confirm password" type="password" autoComplete="new-password" placeholder="Repeat your password" value={v.confirm} onChange={set('confirm')} error={errors.confirm} />

      <label className="check terms">
        <input type="checkbox" checked={v.terms} onChange={set('terms')} />
        <span>I agree to the <Link to="/terms" className="link-blue">Terms</Link> and <Link to="/privacy" className="link-blue">Privacy Policy</Link>.</span>
      </label>
      {errors.terms && <span className="afield-err terms-err" role="alert">{errors.terms}</span>}

      <button className="btn btn-gold btn-block btn-xl" disabled={busy}>{busy ? 'Creating account…' : 'Create account'}</button>
      <p className="auth-info">We will email a 6-digit code to confirm you are a KU student. Your account is only activated once the code is verified.</p>
    </form>
  );
}
