import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Spinner from '../components/Spinner';

// Only for visitors who are NOT logged in (login, register, ...)
export default function GuestRoute() {
  const { isLoggedIn, loading } = useAuth();
  if (loading) return <div className="grid min-h-[60vh] place-items-center"><Spinner /></div>;
  return isLoggedIn ? <Navigate to="/" replace /> : <Outlet />;
}
