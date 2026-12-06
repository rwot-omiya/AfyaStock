import { Navigate, useLocation } from 'react-router-dom';

function ProtectedRoute({ children, roles = [] }) {
  const location = useLocation();
  const token = localStorage.getItem('access_token');
  let user = null;
  try { user = JSON.parse(localStorage.getItem('auth_user') || 'null'); } catch { user = null; }

  if (!token || !user) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }
  if (roles.length && !roles.includes(user.role)) return <Navigate to="/" replace state={{ denied: true }} />;

  return children;
}

export default ProtectedRoute;
