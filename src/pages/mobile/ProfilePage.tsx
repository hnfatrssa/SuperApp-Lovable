import { useNavigate } from 'react-router-dom';
import { 
  User, 
  Settings, 
  Shield, 
  HelpCircle, 
  LogOut,
  LogIn,
  ChevronRight,
  Mail,
  Moon,
  Sun
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';
import { useTheme } from '@/hooks/use-theme';
import { LayoutDashboard } from 'lucide-react';

const menuItems = [
  { icon: Settings, label: 'Account Settings', path: '/profile/settings', requiresAuth: true },
  { icon: Shield, label: 'Privacy & Security', path: '/profile/privacy', requiresAuth: true },
  { icon: HelpCircle, label: 'Help & Support', path: '/profile/help', requiresAuth: false },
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

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <header className="px-4 pt-safe-top pb-6 safe-top">
        <h1 className="text-xl font-semibold text-foreground">Profile</h1>
      </header>

      <main className="space-y-4 px-4">
        {/* Profile Card */}
        <div className="bg-card rounded-xl p-5 shadow-card">
          <div className="flex items-center gap-4">
            <div className={cn(
              'w-16 h-16 rounded-full flex items-center justify-center',
              'bg-primary/10 text-primary'
            )}>
              {isAuthenticated && user?.avatar ? (
                <img 
                  src={user.avatar} 
                  alt={user.name}
                  className="w-full h-full rounded-full object-cover"
                />
              ) : (
                <User className="w-7 h-7" />
              )}
            </div>
            <div className="flex-1">
              {isAuthenticated ? (
                <>
                  <h2 className="text-lg font-semibold text-foreground">
                    {user?.name || 'User'}
                  </h2>
                  <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <Mail className="w-3.5 h-3.5" />
                    {user?.email}
                  </div>
                  <span className="inline-block mt-1 px-2 py-0.5 text-xs font-medium bg-primary/10 text-primary rounded-full">
                    {user?.role || 'Member'}
                  </span>
                </>
              ) : (
                <>
                  <h2 className="text-lg font-semibold text-foreground">Guest</h2>
                  <p className="text-sm text-muted-foreground">Sign in to access all features</p>
                </>
              )}
            </div>
          </div>
        </div>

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

        {/* Admin Portal Button (if admin authenticated) */}
        {isAdminAuthenticated && (
          <button
            onClick={() => navigate('/admin')}
            className={cn(
              'w-full flex items-center gap-3 p-4',
              'bg-card rounded-xl shadow-card',
              'text-foreground hover:bg-muted/50',
              'transition-colors touch-feedback'
            )}
          >
            <LayoutDashboard className="w-5 h-5 text-primary" />
            <span className="flex-1 text-left text-sm font-medium">
              Admin Portal
            </span>
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
          </button>
        )}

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

        {/* Logout Button (if authenticated) */}
        {isAuthenticated && (
          <button
            onClick={handleLogout}
            className={cn(
              'w-full flex items-center gap-3 p-4',
              'bg-card rounded-xl shadow-card',
              'text-destructive hover:bg-destructive/5',
              'transition-colors touch-feedback'
            )}
          >
            <LogOut className="w-5 h-5" />
            <span className="flex-1 text-left text-sm font-medium">
              Sign Out
            </span>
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
