import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Spinner from '../components/Spinner';

// Only for logged-in users (cart, checkout, profile, ...)
export default function UserRoute() {
  const { isLoggedIn, loading } = useAuth();
  const location = useLocation();
  if (loading) return <div className="grid min-h-[60vh] place-items-center"><Spinner /></div>;
  return isLoggedIn ? <Outlet /> : <Navigate to="/login" state={{ from: location }} replace />;
}
