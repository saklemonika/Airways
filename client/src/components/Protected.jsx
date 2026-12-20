import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../AuthContext';

export default function Protected({ children, roles }) {
  const { user } = useAuth();
  const loc = useLocation();
  if (!user) return <Navigate to="/login" state={{ from: loc.pathname }} replace />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/" replace />;
  return children;
}
