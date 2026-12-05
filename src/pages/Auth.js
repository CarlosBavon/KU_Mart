import { Link, Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AuthShell from '../components/auth/AuthShell';
import LoginForm from '../components/auth/LoginForm';
import RegisterForm from '../components/auth/RegisterForm';
import VerifyForm from '../components/auth/VerifyForm';
import ForgotForm from '../components/auth/ForgotForm';

// One page component for /login, /register, /verify and /forgot-password.
// mode: 'login' | 'register' | 'verify' | 'forgot'
export default function Auth({ mode }) {
  const { isAuthed, loading } = useAuth();
  const location = useLocation();
  if (!loading && isAuthed && mode !== 'verify') return <Navigate to={location.state?.from?.pathname || '/'} replace />;

  const tabs = mode === 'login' || mode === 'register';

  return (
    <AuthShell>
      <div className="auth-card">
        {tabs && (
          <div className="auth-tabs" role="tablist">
            <Link to="/login" role="tab" aria-selected={mode === 'login'} className={mode === 'login' ? 'on' : ''} state={location.state}>Sign in</Link>
            <Link to="/register" role="tab" aria-selected={mode === 'register'} className={mode === 'register' ? 'on' : ''}>Create account</Link>
          </div>
        )}
        {mode === 'login' && <LoginForm notice={location.state?.notice} />}
        {mode === 'register' && <RegisterForm />}
        {mode === 'verify' && <VerifyForm />}
        {mode === 'forgot' && <ForgotForm />}
      </div>
    </AuthShell>
  );
}
