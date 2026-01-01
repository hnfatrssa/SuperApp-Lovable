import { Link, useLocation } from 'react-router-dom';
import { 
  Home, Grid3X3, Newspaper, User, Settings, Bell,
  Calendar, MessageSquare, Search, Heart, Star, Bookmark,
  type LucideIcon
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useCMS } from '@/contexts/CMSContext';

const iconMap: Record<string, LucideIcon> = {
  Home, Grid3X3, Newspaper, User, Settings, Bell,
  Calendar, MessageSquare, Search, Heart, Star, Bookmark,
};

export function BottomNav() {
  const location = useLocation();
  const { navItems } = useCMS();

  const sortedNavItems = [...navItems].sort((a, b) => a.order - b.order);

  const renderIcon = (item: typeof navItems[0], isActive: boolean) => {
    if (item.iconType === 'image' && item.icon?.startsWith('data:')) {
      return (
        <img 
          src={item.icon} 
          alt={item.label} 
          className={cn(
            'w-5 h-5 mb-1 object-contain transition-transform',
            isActive && 'scale-110',
            !isActive && 'opacity-60'
          )} 
        />
      );
    }
    const IconComponent = iconMap[item.icon] || Home;
    return (
      <IconComponent className={cn(
        'w-5 h-5 mb-1 transition-transform',
        isActive && 'scale-110'
      )} />
    );
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border safe-bottom">
      <div className="max-w-md mx-auto flex items-center justify-around h-16 px-2">
        {sortedNavItems.map((item) => {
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
              {renderIcon(item, isActive)}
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
