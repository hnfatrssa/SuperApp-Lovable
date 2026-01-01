import { Outlet, Navigate } from 'react-router-dom';
import { BottomNav } from '@/components/mobile/BottomNav';
import { useAuth } from '@/contexts/AuthContext';

export function MobileLayout() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="app-container">
      <Outlet />
      <BottomNav />
    </div>
  );
}
