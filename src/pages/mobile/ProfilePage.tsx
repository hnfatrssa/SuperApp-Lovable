import { useNavigate } from 'react-router-dom';
import { 
  User, 
  Settings, 
  Shield, 
  HelpCircle, 
  LogOut,
  LogIn,
  ChevronRight,
  Bell,
  Moon,
  Sun,
  UserCog
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';
import { useTheme } from '@/hooks/use-theme';

const menuItems = [
  { icon: UserCog, label: 'Edit Profile', path: '/profile/edit', requiresAuth: true },
  { icon: Bell, label: 'Notifications', path: '/notifications', requiresAuth: true },
  { icon: Shield, label: 'Privacy & Security', path: '/profile/privacy', requiresAuth: true },
  { icon: HelpCircle, label: 'Help & Support', path: '/profile/help', requiresAuth: false },
  { icon: Settings, label: 'Settings', path: '/profile/settings', requiresAuth: true },
];

export default function ProfilePage() {
  const navigate = useNavigate();
  const { user, isAuthenticated, isAdminAuthenticated, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const handleLogout = () => {
    logout();
    navigate('/home');
  };

  const handleLogin = () => {
    navigate('/login');
  };

  // Check if user is admin (has admin role or is admin authenticated)
  const isAdmin = isAdminAuthenticated || user?.role === 'Admin' || user?.role === 'Super Admin';

  return (
    <div className="min-h-screen pb-20">
      {/* Gradient Header */}
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500" />
        <div className="relative px-4 pt-8 pb-12 text-center">
          {/* Avatar */}
          <div className={cn(
            'w-20 h-20 mx-auto rounded-full flex items-center justify-center',
            'bg-white text-primary border-4 border-white shadow-lg'
          )}>
            {isAuthenticated && user?.avatar ? (
              <img 
                src={user.avatar} 
                alt={user.name}
                className="w-full h-full rounded-full object-cover"
              />
            ) : (
              <span className="text-2xl font-bold text-primary">
                {isAuthenticated ? user?.name?.charAt(0) || 'U' : 'G'}
              </span>
            )}
          </div>
          
          {/* User Info */}
          <h2 className="mt-3 text-lg font-semibold text-white">
            {isAuthenticated ? user?.name || 'User' : 'Guest'}
          </h2>
          <p className="text-sm text-white/80">
            {isAuthenticated ? user?.email : 'Sign in to access all features'}
          </p>
          
          {/* Role Badge */}
          {isAuthenticated && (
            <span className={cn(
              'inline-block mt-2 px-3 py-1 text-xs font-medium rounded-full',
              isAdmin 
                ? 'bg-primary text-primary-foreground' 
                : 'bg-white/20 text-white'
            )}>
              {isAdmin ? 'Super Admin' : user?.role || 'Member'}
            </span>
          )}
        </div>
      </header>

      <main className="space-y-3 px-4 -mt-4">
        {/* Login Button (if not authenticated) */}
        {!isAuthenticated && (
          <button
            onClick={handleLogin}
            className={cn(
              'w-full flex items-center gap-3 p-4',
              'bg-primary text-primary-foreground rounded-xl',
              'transition-colors touch-feedback hover:bg-primary/90'
            )}
          >
            <LogIn className="w-5 h-5" />
            <span className="flex-1 text-left text-sm font-medium">
              Sign In
            </span>
            <ChevronRight className="w-4 h-4" />
          </button>
        )}

        {/* Menu Items */}
        <div className="bg-card rounded-xl shadow-card divide-y divide-border">
          {menuItems
            .filter(item => isAuthenticated || !item.requiresAuth)
            .map((item) => (
              <button
                key={item.path}
                onClick={() => {
                  if (item.requiresAuth && !isAuthenticated) {
                    navigate('/login');
                  } else {
                    navigate(item.path);
                  }
                }}
                className={cn(
                  'w-full flex items-center gap-3 p-4',
                  'text-foreground hover:bg-muted/50',
                  'transition-colors touch-feedback'
                )}
              >
                <item.icon className="w-5 h-5 text-muted-foreground" />
                <span className="flex-1 text-left text-sm font-medium">
                  {item.label}
                </span>
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
              </button>
            ))}
        </div>

        {/* Appearance Toggle */}
        <div className="bg-card rounded-xl shadow-card">
          <button
            onClick={toggleTheme}
            className={cn(
              'w-full flex items-center gap-3 p-4',
              'text-foreground hover:bg-muted/50',
              'transition-colors touch-feedback'
            )}
          >
            {theme === 'dark' ? (
              <Moon className="w-5 h-5 text-muted-foreground" />
            ) : (
              <Sun className="w-5 h-5 text-muted-foreground" />
            )}
            <span className="flex-1 text-left text-sm font-medium">
              Appearance
            </span>
            <span className="text-sm text-muted-foreground capitalize">
              {theme === 'dark' ? 'Dark' : 'Light'}
            </span>
          </button>
        </div>

        {/* Admin Panel Button (if admin) */}
        {isAuthenticated && isAdmin && (
          <button
            onClick={() => navigate('/admin')}
            className={cn(
              'w-full flex items-center justify-center gap-2 p-4',
              'bg-primary text-primary-foreground rounded-xl',
              'transition-colors touch-feedback hover:bg-primary/90'
            )}
          >
            <Shield className="w-5 h-5" />
            <span className="text-sm font-medium">Admin Panel</span>
          </button>
        )}

        {/* Logout Button (if authenticated) */}
        {isAuthenticated && (
          <button
            onClick={handleLogout}
            className={cn(
              'w-full flex items-center justify-center gap-2 p-4',
              'bg-card rounded-xl shadow-card border border-destructive/30',
              'text-destructive hover:bg-destructive/5',
              'transition-colors touch-feedback'
            )}
          >
            <LogOut className="w-5 h-5" />
            <span className="text-sm font-medium">Sign Out</span>
          </button>
        )}

        {/* App Info */}
        <div className="text-center pt-4 pb-8">
          <p className="text-xs text-muted-foreground">
            Superapp Shell v0.1
          </p>
          <p className="text-xs text-muted-foreground/50 mt-1">
            Built with Lovable
          </p>
        </div>
      </main>
    </div>
  );
}
