import { useAuth } from '../auth/auth-context';
import { Navigate } from 'react-router';

export function DashboardPage() {
  const { user, logout } = useAuth();
  
  if (!user) return <Navigate to="/login" replace />;

  return (
    <div>
      <h1>Dashboard</h1>
      <p>Welcome, {user.name}</p>
      <button onClick={logout}>Logout</button>
    </div>
  );
}