import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authApi } from '../../api/auth';
import { isKuEmail, isStrongPassword } from '../../utils/validators';
import Field from './Field';
import OtpInput from './OtpInput';

// Step 1: ask for email. Step 2: enter emailed code + new password.
export default function ForgotForm() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [pw, setPw] = useState('');
  const [confirm, setConfirm] = useState('');
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [info, setInfo] = useState('');
  const [busy, setBusy] = useState(false);

  const sendCode = async (e) => {
    e.preventDefault();
    if (!isKuEmail(email)) { setErrors({ email: 'Use your KU email, e.g. name@students.ku.ac.ke.' }); return; }
    setErrors({}); setFormError(''); setBusy(true);
    try {
      await authApi.forgot({ email: email.trim().toLowerCase() });
    } catch (err) {
      if (err.status >= 500 || !err.status) { setFormError(err.message); setBusy(false); return; }
    }
    // Same message whether or not the account exists (avoids leaking who is registered).
    setInfo('If that email has an account, we have sent a 6-digit reset code.');
    setStep(2); setBusy(false);
  };

  const reset = async (e) => {
    e.preventDefault();
    const errs = {};
    if (code.length !== 6) errs.code = 'Enter the 6-digit code.';
    if (!isStrongPassword(pw)) errs.pw = 'Use 8+ characters with upper and lower case letters and a number.';
    if (confirm !== pw) errs.confirm = 'Passwords do not match.';
    setErrors(errs); setFormError('');
    if (Object.keys(errs).length) return;
    setBusy(true);
    try {
      await authApi.reset({ email: email.trim().toLowerCase(), code, password: pw });
      navigate('/login', { replace: true, state: { notice: 'Password updated. Sign in with your new password.' } });
    } catch (err) {
      setFormError(err.errorCode === 'CODE_EXPIRED' ? 'This code has expired. Go back and request a new one.' : err.message);
    } finally { setBusy(false); }
  };

  if (step === 1) {
    return (
      <form onSubmit={sendCode} noValidate>
        <h2 className="auth-title">Forgot password?</h2>
        <p className="muted auth-sub">Enter your KU email and we will send you a reset code.</p>
        {formError && <div className="alert alert-error" role="alert">{formError}</div>}
        <Field id="f-email" label="Student email" type="email" placeholder="name@students.ku.ac.ke" autoComplete="email"
          value={email} onChange={(e) => setEmail(e.target.value)} error={errors.email} />
        <button className="btn btn-gold btn-block btn-xl" disabled={busy}>{busy ? 'Sending…' : 'Send reset code'}</button>
        <p className="auth-resend"><Link to="/login" className="link-blue">Back to sign in</Link></p>
      </form>
    );
  }

  return (
    <form onSubmit={reset} noValidate>
      <h2 className="auth-title">Reset password</h2>
      <p className="muted auth-sub">Enter the code sent to <strong>{email}</strong> and choose a new password.</p>
      {info && <div className="alert alert-ok" role="status">{info}</div>}
      {formError && <div className="alert alert-error" role="alert">{formError}</div>}
      <OtpInput value={code} onChange={setCode} disabled={busy} invalid={!!errors.code} />
      {errors.code && <span className="afield-err" role="alert">{errors.code}</span>}
      <div style={{ height: 16 }} />
      <Field id="f-pw" label="New password" type="password" autoComplete="new-password" placeholder="Create a new password" value={pw} onChange={(e) => setPw(e.target.value)} error={errors.pw} />
      <Field id="f-confirm" label="Confirm new password" type="password" autoComplete="new-password" placeholder="Repeat the new password" value={confirm} onChange={(e) => setConfirm(e.target.value)} error={errors.confirm} />
      <button className="btn btn-gold btn-block btn-xl" disabled={busy}>{busy ? 'Updating…' : 'Update password'}</button>
      <p className="auth-resend"><button type="button" className="link-blue" onClick={() => { setStep(1); setCode(''); }}>Use a different email</button></p>
    </form>
  );
}
