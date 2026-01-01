import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Bell, Info, AlertTriangle, CheckCircle, AlertCircle, LogIn } from 'lucide-react';
import { cn } from '@/lib/utils';
import { mockNotifications, type Notification } from '@/lib/mock-data';
import { formatDistanceToNow } from 'date-fns';
import { useAuth } from '@/contexts/AuthContext';

const typeIcons = {
  info: Info,
  warning: AlertTriangle,
  success: CheckCircle,
  alert: AlertCircle,
};

const typeColors = {
  info: 'bg-blue-500/10 text-blue-600',
  warning: 'bg-yellow-500/10 text-yellow-600',
  success: 'bg-green-500/10 text-green-600',
  alert: 'bg-red-500/10 text-red-600',
};

export default function NotificationsPage() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);

  // Require login for notifications
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background pb-20">
        {/* Header */}
        <header className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm border-b border-border">
          <div className="flex items-center gap-3 p-4">
            <button
              onClick={() => navigate(-1)}
              className="p-2 -ml-2 rounded-lg hover:bg-muted transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="text-lg font-semibold text-foreground">Notifications</h1>
          </div>
        </header>

        {/* Login Required */}
        <div className="flex flex-col items-center justify-center px-6 py-20">
          <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
            <Bell className="w-8 h-8 text-muted-foreground" />
          </div>
          <h2 className="text-lg font-semibold text-foreground mb-2">Sign in required</h2>
          <p className="text-sm text-muted-foreground text-center mb-6">
            Please sign in to view your notifications
          </p>
          <button
            onClick={() => navigate('/login')}
            className={cn(
              'flex items-center gap-2 px-6 py-3 rounded-xl',
              'bg-primary text-primary-foreground font-medium',
              'hover:bg-primary/90 transition-colors'
            )}
          >
            <LogIn className="w-5 h-5" />
            Sign In
          </button>
        </div>
      </div>
    );
  }

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const markAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => 
      n.id === id ? { ...n, isRead: true } : n
    ));
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  const handleNotificationClick = (notification: Notification) => {
    markAsRead(notification.id);
    
    if (notification.linkType === 'internal' && notification.linkTarget) {
      navigate(notification.linkTarget);
    } else if (notification.linkType === 'webview' && notification.linkTarget) {
      navigate(`/webview?url=${encodeURIComponent(notification.linkTarget)}`);
    } else if (notification.linkType === 'external' && notification.linkTarget) {
      window.open(notification.linkTarget, '_blank');
    }
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate(-1)}
              className="p-2 -ml-2 rounded-lg hover:bg-muted transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-lg font-semibold text-foreground">Notifications</h1>
              {unreadCount > 0 && (
                <p className="text-xs text-muted-foreground">{unreadCount} unread</p>
              )}
            </div>
          </div>
          
          {unreadCount > 0 && (
            <button
              onClick={markAllAsRead}
              className="text-sm text-primary font-medium"
            >
              Mark all read
            </button>
          )}
        </div>
      </header>

      {/* Notifications List */}
      <div className="p-4 space-y-3">
        {notifications.length === 0 ? (
          <div className="text-center py-12">
            <Bell className="w-12 h-12 text-muted-foreground/50 mx-auto mb-3" />
            <p className="text-muted-foreground">No notifications yet</p>
          </div>
        ) : (
          notifications
            .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
            .map((notification) => {
              const IconComponent = typeIcons[notification.type];
              const colorClass = typeColors[notification.type];
              
              return (
                <button
                  key={notification.id}
                  onClick={() => handleNotificationClick(notification)}
                  className={cn(
                    'w-full flex items-start gap-3 p-4 rounded-xl text-left transition-colors',
                    notification.isRead ? 'bg-card' : 'bg-primary/5 border border-primary/10'
                  )}
                >
                  <div className={cn('p-2 rounded-lg flex-shrink-0', colorClass)}>
                    <IconComponent className="w-5 h-5" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <p className={cn(
                        'font-medium text-foreground',
                        !notification.isRead && 'font-semibold'
                      )}>
                        {notification.title}
                      </p>
                      {!notification.isRead && (
                        <span className="w-2 h-2 rounded-full bg-primary flex-shrink-0 mt-2" />
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground mt-0.5 line-clamp-2">
                      {notification.message}
                    </p>
                    <p className="text-xs text-muted-foreground mt-2">
                      {formatDistanceToNow(new Date(notification.createdAt), { addSuffix: true })}
                    </p>
                  </div>
                </button>
              );
            })
        )}
      </div>
    </div>
  );
}
