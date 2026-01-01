import { Outlet } from 'react-router-dom';
import { BottomNav } from '@/components/mobile/BottomNav';

export function MobileLayout() {
  return (
    <div className="app-container">
      <Outlet />
      <BottomNav />
    </div>
  );
}
