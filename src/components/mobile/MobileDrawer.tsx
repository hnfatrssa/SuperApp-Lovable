import { useNavigate } from 'react-router-dom';
import { X, Home, User, Bell, Grid3X3, Newspaper, Settings, HelpCircle, LogOut } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuth } from '@/contexts/AuthContext';
import { mockMenuItems } from '@/lib/mock-data';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Home,
  User,
  Bell,
  Grid3X3,
  Newspaper,
  Settings,
  HelpCircle,
};

interface MobileDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function MobileDrawer({ open, onClose }: MobileDrawerProps) {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleNavigate = (target: string) => {
    navigate(target);
    onClose();
  };

  const handleLogout = () => {
    logout();
    onClose();
    navigate('/login');
  };

  return (
    <>
      {/* Backdrop */}
      <div 
        className={cn(
          'fixed inset-0 z-50 bg-black/50 backdrop-blur-sm transition-opacity duration-300',
          open ? 'opacity-100' : 'opacity-0 pointer-events-none'
        )}
        onClick={onClose}
      />

      {/* Drawer */}
      <div className={cn(
        'fixed top-0 left-0 z-50 h-full w-72 bg-card shadow-xl',
        'transform transition-transform duration-300 ease-out',
        open ? 'translate-x-0' : '-translate-x-full'
      )}>
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <span className="text-primary font-semibold">
                {user?.name?.charAt(0) || 'U'}
              </span>
            </div>
            <div>
              <p className="font-medium text-foreground">{user?.name || 'Guest'}</p>
              <p className="text-xs text-muted-foreground">{user?.email || 'Not logged in'}</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-muted transition-colors"
          >
            <X className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>

        {/* Menu Items */}
        <nav className="p-3 space-y-1">
          {mockMenuItems.sort((a, b) => a.order - b.order).map((item) => {
            const IconComponent = iconMap[item.icon] || HelpCircle;
            return (
              <button
                key={item.id}
                onClick={() => item.target && handleNavigate(item.target)}
                className={cn(
                  'w-full flex items-center gap-3 px-4 py-3 rounded-xl',
                  'text-foreground hover:bg-muted transition-colors',
                  'text-left'
                )}
              >
                <IconComponent className="w-5 h-5 text-muted-foreground" />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-border">
          <button
            onClick={handleLogout}
            className={cn(
              'w-full flex items-center gap-3 px-4 py-3 rounded-xl',
              'text-destructive hover:bg-destructive/10 transition-colors'
            )}
          >
            <LogOut className="w-5 h-5" />
            <span className="font-medium">Sign Out</span>
          </button>
        </div>
      </div>
    </>
  );
}
