import { Bell, Search, Menu, CreditCard } from 'lucide-react';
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

  return (
    <header className={cn(
      'sticky top-0 z-40 bg-background/95 backdrop-blur-sm',
      'px-4 pt-safe-top pb-3 safe-top'
    )}>
      <div className="flex items-center gap-3">
        {/* Menu Button */}
        <button className={cn(
          'w-10 h-10 rounded-xl bg-card shadow-card',
          'flex items-center justify-center',
          'text-muted-foreground hover:text-foreground',
          'transition-colors touch-feedback'
        )}>
          <Menu className="w-5 h-5" />
        </button>

        {/* Search Bar */}
        <div className="flex-1">
          <div className={cn(
            'flex items-center gap-2 px-4 py-2.5 rounded-xl',
            'bg-card shadow-card'
          )}>
            <Search className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Search...</span>
          </div>
        </div>

        {/* Action Buttons */}
        {showActions && (
          <div className="flex items-center gap-2">
            <button className={cn(
              'relative w-10 h-10 rounded-xl bg-card shadow-card',
              'flex items-center justify-center',
              'text-muted-foreground hover:text-foreground',
              'transition-colors touch-feedback'
            )}>
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-destructive rounded-full" />
            </button>
            <button className={cn(
              'h-10 px-4 rounded-xl bg-foreground text-background',
              'flex items-center gap-2',
              'font-medium text-sm',
              'transition-colors touch-feedback hover:bg-foreground/90'
            )}>
              <CreditCard className="w-4 h-4" />
              <span>Pay</span>
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
