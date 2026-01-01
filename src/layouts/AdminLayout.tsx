import { Outlet, Navigate, Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Image, 
  Grid3X3, 
  Newspaper, 
  Bell,
  Navigation, 
  Users,
  LogOut,
  Menu,
  X,
  ChevronLeft,
  Sun,
  Moon,
  FileText,
  ChevronDown
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

type AdminTheme = 'light' | 'dark';

function useAdminTheme() {
  const [theme, setThemeState] = useState<AdminTheme>(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('admin-theme') as AdminTheme;
      if (stored) return stored;
      return 'light';
    }
    return 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
    localStorage.setItem('admin-theme', theme);

    return () => {
      const appTheme = localStorage.getItem('app-theme') || 'light';
      root.classList.remove('light', 'dark');
      root.classList.add(appTheme);
    };
  }, [theme]);

  const toggleTheme = () => {
    setThemeState(prev => prev === 'light' ? 'dark' : 'light');
  };

  return { theme, toggleTheme };
}

const sidebarItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/admin', roles: ['Super Admin'] },
  { icon: Image, label: 'Banners', path: '/admin/banners', roles: ['Super Admin', 'Banner & News Admin'] },
  { icon: Grid3X3, label: 'Features', path: '/admin/features', roles: ['Super Admin', 'Features & Nav Admin'] },
  { icon: Newspaper, label: 'News', path: '/admin/news', roles: ['Super Admin', 'Banner & News Admin'] },
  { icon: Navigation, label: 'Navigation', path: '/admin/navigation', roles: ['Super Admin', 'Features & Nav Admin'] },
  { icon: Bell, label: 'Notifications', path: '/admin/notifications', roles: ['Super Admin'] },
  { icon: Users, label: 'Users', path: '/admin/users', roles: ['Super Admin'] },
];

const docItems = [
  { label: 'BRD', path: '/admin/docs/brd' },
  { label: 'PRD', path: '/admin/docs/prd' },
  { label: 'User Manual (App)', path: '/admin/docs/user-manual-app' },
  { label: 'User Manual (CMS)', path: '/admin/docs/user-manual-cms' },
  { label: 'FDD', path: '/admin/docs/fdd' },
  { label: 'TDD', path: '/admin/docs/tdd' },
  { label: 'API Docs', path: '/admin/docs/api' },
];

export function AdminLayout() {
  const { isAdminAuthenticated, adminUser, adminLogout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isDocsOpen, setIsDocsOpen] = useState(location.pathname.startsWith('/admin/docs'));
  const { theme, toggleTheme } = useAdminTheme();

  // Redirect non-Super Admin from dashboard to their default page
  if (isAdminAuthenticated && location.pathname === '/admin') {
    if (adminUser?.role === 'Banner & News Admin') {
      return <Navigate to="/admin/banners" replace />;
    }
    if (adminUser?.role === 'Features & Nav Admin') {
      return <Navigate to="/admin/features" replace />;
    }
  }

  if (!isAdminAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  const handleLogout = () => {
    adminLogout();
  };

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Mobile Header */}
      <header className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-card border-b border-border h-14 flex items-center px-4">
        <button
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="p-2 -ml-2 text-foreground"
        >
          {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
        <span className="ml-3 font-semibold text-foreground">Admin CMS</span>
      </header>

      {/* Sidebar */}
      <aside className={cn(
        'fixed top-0 left-0 z-40 h-full w-64 bg-card border-r border-border',
        'transform transition-transform duration-200',
        'lg:translate-x-0',
        isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
      )}>
        {/* Logo */}
        <div className="h-14 lg:h-16 flex items-center justify-between px-6 border-b border-border">
          <div className="flex items-center">
            <div className="w-8 h-8 rounded-lg bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">
              S
            </div>
            <span className="ml-3 font-semibold text-foreground">Superapp CMS</span>
          </div>
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg hover:bg-muted transition-colors"
            title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
          >
            {theme === 'light' ? (
              <Moon className="w-4 h-4 text-muted-foreground" />
            ) : (
              <Sun className="w-4 h-4 text-yellow-500" />
            )}
          </button>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-1">
          {sidebarItems
            .filter(item => item.roles.includes(adminUser?.role || ''))
            .map((item) => {
              const isActive = location.pathname === item.path || 
                (item.path !== '/admin' && location.pathname.startsWith(item.path));
              
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsSidebarOpen(false)}
                  className={cn(
                    'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium',
                    'transition-colors',
                    isActive 
                      ? 'bg-primary text-primary-foreground' 
                      : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                  )}
                >
                  <item.icon className="w-5 h-5" />
                  {item.label}
                </Link>
              );
            })}

          {/* Separator & Documentations - Super Admin only */}
          {adminUser?.role === 'Super Admin' && (
            <>
              <div className="my-3 border-t border-border" />
              <Collapsible open={isDocsOpen} onOpenChange={setIsDocsOpen}>
                <CollapsibleTrigger className={cn(
                  'flex items-center justify-between w-full px-3 py-2.5 rounded-lg text-sm font-medium',
                  'transition-colors',
                  location.pathname.startsWith('/admin/docs')
                    ? 'bg-primary/10 text-primary'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                )}>
                  <div className="flex items-center gap-3">
                    <FileText className="w-5 h-5" />
                    Documentations
                  </div>
                  <ChevronDown className={cn(
                    "w-4 h-4 transition-transform",
                    isDocsOpen && "rotate-180"
                  )} />
                </CollapsibleTrigger>
                <CollapsibleContent className="pl-8 space-y-1 mt-1">
                  {docItems.map((doc) => {
                    const isDocActive = location.pathname === doc.path;
                    return (
                      <Link
                        key={doc.path}
                        to={doc.path}
                        onClick={() => setIsSidebarOpen(false)}
                        className={cn(
                          'block px-3 py-2 rounded-lg text-sm',
                          'transition-colors',
                          isDocActive
                            ? 'bg-primary text-primary-foreground'
                            : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                        )}
                      >
                        {doc.label}
                      </Link>
                    );
                  })}
                </CollapsibleContent>
              </Collapsible>
            </>
          )}
        </nav>

        {/* User Section */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-border">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-semibold">
              {adminUser?.name?.charAt(0) || 'A'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-foreground truncate">
                {adminUser?.name || 'Admin'}
              </p>
              <span className={cn(
                "inline-flex px-1.5 py-0.5 text-xs rounded font-medium",
                adminUser?.role === 'Super Admin' && "bg-red-500/10 text-red-600",
                adminUser?.role === 'Banner & News Admin' && "bg-amber-500/10 text-amber-600",
                adminUser?.role === 'Features & Nav Admin' && "bg-emerald-500/10 text-emerald-600"
              )}>
                {adminUser?.role || 'Admin'}
              </span>
            </div>
          </div>
          <p className="text-xs text-muted-foreground mb-3 truncate">
            {adminUser?.email || 'admin@superapp.com'}
          </p>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              className="flex-1 gap-1.5"
              onClick={() => navigate('/home')}
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              App
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="flex-1 gap-1.5 text-destructive hover:text-destructive"
              onClick={handleLogout}
            >
              <LogOut className="w-3.5 h-3.5" />
              Logout
            </Button>
          </div>
        </div>
      </aside>

      {/* Mobile overlay */}
      {isSidebarOpen && (
        <div 
          className="lg:hidden fixed inset-0 z-30 bg-background/80 backdrop-blur-sm"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <main className={cn(
        'lg:ml-64 min-h-screen',
        'pt-14 lg:pt-0'
      )}>
        <div className="p-4 lg:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
