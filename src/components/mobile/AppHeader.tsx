import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, Search, Menu } from 'lucide-react';
import { cn } from '@/lib/utils';
import { MobileDrawer } from './MobileDrawer';
import { mockNotifications } from '@/lib/mock-data';

interface AppHeaderProps {
  title?: string;
  showGreeting?: boolean;
  showActions?: boolean;
}

export function AppHeader({ 
  title, 
  showGreeting = false,
  showActions = true 
}: AppHeaderProps) {
  const navigate = useNavigate();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const unreadCount = mockNotifications.filter(n => !n.isRead).length;

  return (
    <>
      <header className={cn(
        'sticky top-0 z-40 bg-background/95 backdrop-blur-sm',
        'px-4 pt-safe-top pb-3 safe-top'
      )}>
        <div className="flex items-center gap-3">
          {/* Menu Button */}
          <button 
            onClick={() => setDrawerOpen(true)}
            className={cn(
              'w-10 h-10 rounded-xl bg-card shadow-card',
              'flex items-center justify-center',
              'text-muted-foreground hover:text-foreground',
              'transition-colors touch-feedback'
            )}
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Search Bar */}
          <button 
            onClick={() => navigate('/search')}
            className="flex-1"
          >
            <div className={cn(
              'flex items-center gap-2 px-4 py-2.5 rounded-xl',
              'bg-card shadow-card'
            )}>
              <Search className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Search...</span>
            </div>
          </button>

          {/* Notification Button */}
          {showActions && (
            <button 
              onClick={() => navigate('/notifications')}
              className={cn(
                'relative w-10 h-10 rounded-xl bg-card shadow-card',
                'flex items-center justify-center',
                'text-muted-foreground hover:text-foreground',
                'transition-colors touch-feedback'
              )}
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 bg-destructive text-destructive-foreground text-xs font-medium rounded-full flex items-center justify-center">
                  {unreadCount > 9 ? '9+' : unreadCount}
                </span>
              )}
            </button>
          )}
        </div>
      </header>

      <MobileDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </>
  );
}
