import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { authApi } from '../../api/auth';
import { apiFieldErrors, validateLogin } from '../../utils/validators';
import Field from './Field';

export default function LoginForm({ notice }) {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';

  const [v, setV] = useState({ email: '', password: '', remember: true });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setV({ ...v, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    const errs = validateLogin(v);
    setErrors(errs); setFormError('');
    if (Object.keys(errs).length) return;
    setBusy(true);
    try {
      await login(v.email.trim().toLowerCase(), v.password, v.remember);
      navigate(from, { replace: true });
    } catch (err) {
      if (err.errorCode === 'EMAIL_NOT_VERIFIED') {
        // The backend decides verification status; send them to enter the code.
        authApi.resend({ email: v.email.trim().toLowerCase() }).catch(() => {});
        navigate('/verify', { state: { email: v.email.trim().toLowerCase(), reason: 'login' } });
        return;
      }
      setErrors(apiFieldErrors(err));
      setFormError(err.status === 401 ? 'Incorrect email or password.' : err.message);
    } finally { setBusy(false); }
  };

  return (
    <form onSubmit={submit} noValidate>
      <h2 className="auth-title">Welcome back</h2>
      <p className="muted auth-sub">Use your KU student email to continue.</p>
      {notice && <div className="alert alert-ok" role="status">{notice}</div>}
      {formError && <div className="alert alert-error" role="alert">{formError}</div>}

      <Field id="l-email" label="Student email" type="email" autoComplete="email" placeholder="name@students.ku.ac.ke"
        value={v.email} onChange={set('email')} error={errors.email} />
      <Field id="l-pw" label="Password" type="password" autoComplete="current-password" placeholder="Enter your password"
        value={v.password} onChange={set('password')} error={errors.password} />

      <div className="auth-row">
        <label className="check"><input type="checkbox" checked={v.remember} onChange={set('remember')} /> Keep me signed in</label>
        <Link to="/forgot-password" className="link-blue">Forgot password?</Link>
      </div>

      <button className="btn btn-gold btn-block btn-xl" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
      <p className="auth-info">New here? Create an account with your @students.ku.ac.ke email and we will send a code to verify you are a KU student.</p>
    </form>
  );
}
