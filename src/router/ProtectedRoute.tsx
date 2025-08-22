import { Navigate } from 'react-router-dom';
import { routes } from './route';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const token = localStorage.getItem('token');

  if (!token) {
    return <Navigate to={routes.login} replace />;
  }

  return <>{children}</>;
}
