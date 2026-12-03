import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

// UI convenience only; the API enforces real authorization.
export default function ProtectedRoute({ children }) {
  const { isAuthed, loading } = useAuth();
  const location = useLocation();
  if (loading) return <div className="spinner" />;
  if (!isAuthed) return <Navigate to="/login" state={{ from: location }} replace />;
  return children;
}
