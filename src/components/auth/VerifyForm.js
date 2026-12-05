import { useEffect, useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { authApi } from '../../api/auth';
import { tokenStore } from '../../api/client';
import { useAuth } from '../../context/AuthContext';
import OtpInput from './OtpInput';

const COOLDOWN = 60;

export default function VerifyForm() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { acceptSession } = useAuth();
  const email = state?.email;

  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [info, setInfo] = useState(state?.reason === 'login' ? 'Your email is not verified yet. We sent you a new code.' : '');
  const [busy, setBusy] = useState(false);
  const [left, setLeft] = useState(COOLDOWN);

  useEffect(() => {
    if (left <= 0) return undefined;
    const t = setTimeout(() => setLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [left]);

  if (!email) return <Navigate to="/register" replace />;

  const verify = async (e) => {
    e?.preventDefault();
    if (code.length !== 6) { setError('Enter the 6-digit code.'); return; }
    setBusy(true); setError(''); setInfo('');
    try {
      const res = await authApi.verify({ email, code });
      if (res.data?.accessToken) {
        tokenStore.set(res.data.accessToken, res.data.refreshToken, true);
        acceptSession(res.data.user);
        navigate('/', { replace: true });
      } else {
        navigate('/login', { replace: true, state: { notice: 'Email verified. You can sign in now.' } });
      }
    } catch (err) {
      setError(err.errorCode === 'CODE_EXPIRED' ? 'This code has expired. Request a new one.' : err.message || 'Invalid code.');
      setCode('');
    } finally { setBusy(false); }
  };

  const resend = async () => {
    setError(''); setInfo('');
    try { await authApi.resend({ email }); setInfo('A new code has been sent.'); setLeft(COOLDOWN); setCode(''); }
    catch (err) { setError(err.message); }
  };

  return (
    <form onSubmit={verify} noValidate>
      <h2 className="auth-title">Verify your email</h2>
      <p className="muted auth-sub">Enter the 6-digit code we sent to <strong>{email}</strong>.</p>
      {info && <div className="alert alert-ok" role="status">{info}</div>}
      {error && <div className="alert alert-error" role="alert">{error}</div>}

      <OtpInput value={code} onChange={setCode} disabled={busy} invalid={!!error} />

      <button className="btn btn-gold btn-block btn-xl" disabled={busy || code.length !== 6}>{busy ? 'Verifying…' : 'Verify and continue'}</button>

      <p className="auth-resend">
        Did not get it?{' '}
        {left > 0 ? <span className="muted">Resend in {left}s</span> : <button type="button" className="link-blue" onClick={resend}>Resend code</button>}
      </p>
      <p className="auth-resend"><Link to="/register" className="link-blue">Use a different email</Link></p>
    </form>
  );
}
