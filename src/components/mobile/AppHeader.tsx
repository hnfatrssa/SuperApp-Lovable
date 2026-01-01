import { Bell, Search } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';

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
  const { user } = useAuth();

  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  const firstName = user?.name?.split(' ')[0] || 'there';

  return (
    <header className={cn(
      'sticky top-0 z-40 bg-background/95 backdrop-blur-sm',
      'px-4 pt-safe-top pb-3 safe-top'
    )}>
      <div className="flex items-center justify-between">
        <div className="flex-1">
          {showGreeting ? (
            <div>
              <p className="text-sm text-muted-foreground">{greeting()}</p>
              <h1 className="text-xl font-semibold text-foreground">{firstName}</h1>
            </div>
          ) : title ? (
            <h1 className="text-xl font-semibold text-foreground">{title}</h1>
          ) : null}
        </div>

        {showActions && (
          <div className="flex items-center gap-2">
            <button className={cn(
              'w-10 h-10 rounded-full bg-card shadow-card',
              'flex items-center justify-center',
              'text-muted-foreground hover:text-foreground',
              'transition-colors touch-feedback'
            )}>
              <Search className="w-5 h-5" />
            </button>
            <button className={cn(
              'relative w-10 h-10 rounded-full bg-card shadow-card',
              'flex items-center justify-center',
              'text-muted-foreground hover:text-foreground',
              'transition-colors touch-feedback'
            )}>
              <Bell className="w-5 h-5" />
              {/* Notification badge */}
              <span className="absolute top-2 right-2 w-2 h-2 bg-destructive rounded-full" />
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
