import { Link, useLocation } from 'react-router-dom';
import { Home, Grid3X3, Newspaper, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useCMS } from '@/contexts/CMSContext';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Home,
  Grid3X3,
  Newspaper,
  User,
};

export function BottomNav() {
  const location = useLocation();
  const { navItems } = useCMS();

  const sortedNavItems = [...navItems].sort((a, b) => a.order - b.order);

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border safe-bottom">
      <div className="max-w-md mx-auto flex items-center justify-around h-16 px-2">
        {sortedNavItems.map((item) => {
          const IconComponent = iconMap[item.icon] || Home;
          const isActive = location.pathname === item.destinationTarget || 
            (item.destinationTarget !== '/' && location.pathname.startsWith(item.destinationTarget));

          return (
            <Link
              key={item.id}
              to={item.destinationTarget}
              className={cn(
                'flex flex-col items-center justify-center flex-1 h-full transition-colors touch-feedback',
                isActive 
                  ? 'text-primary' 
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              <IconComponent className={cn(
                'w-5 h-5 mb-1 transition-transform',
                isActive && 'scale-110'
              )} />
              <span className={cn(
                'text-xs font-medium',
                isActive && 'font-semibold'
              )}>
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
