import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Download, Database, Shield, Bell, Image, Grid3X3, Newspaper, Navigation, Code } from 'lucide-react';

export default function APIDocsPage() {
  const handleDownloadPDF = () => {
    const content = document.getElementById('api-content');
    if (content) {
      const printWindow = window.open('', '_blank');
      if (printWindow) {
        printWindow.document.write(`
          <!DOCTYPE html>
          <html>
          <head>
            <title>API Documentation - Superapp</title>
            <style>
              body { font-family: Arial, sans-serif; padding: 40px; line-height: 1.6; }
              h1 { color: #1a1a1a; border-bottom: 2px solid #3b82f6; padding-bottom: 10px; }
              h2 { color: #2563eb; margin-top: 30px; }
              h3 { color: #374151; }
              table { width: 100%; border-collapse: collapse; margin: 15px 0; }
              th, td { border: 1px solid #ddd; padding: 10px; text-align: left; }
              th { background: #f3f4f6; }
              code { background: #f3f4f6; padding: 2px 6px; border-radius: 4px; font-family: monospace; }
              pre { background: #1e1e1e; color: #d4d4d4; padding: 15px; border-radius: 8px; overflow-x: auto; }
            </style>
          </head>
          <body>
            ${content.innerHTML}
          </body>
          </html>
        `);
        printWindow.document.close();
        printWindow.print();
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">API Documentation</h1>
          <p className="text-muted-foreground">Complete reference for all context methods and data structures</p>
        </div>
        <Button onClick={handleDownloadPDF} className="gap-2">
          <Download className="w-4 h-4" />
          Download PDF
        </Button>
      </div>

      <div id="api-content" className="space-y-6">
        {/* Overview */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Code className="w-5 h-5 text-primary" />
              Overview
            </CardTitle>
          </CardHeader>
          <CardContent className="prose prose-sm max-w-none">
            <p className="text-muted-foreground">
              The Superapp uses React Context API for state management. Two main contexts are provided:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 mt-4">
              <li><strong>CMSContext</strong> - Manages all content data (banners, features, news, navigation, notifications)</li>
              <li><strong>AuthContext</strong> - Manages authentication state for admin users</li>
            </ul>
          </CardContent>
        </Card>

        {/* CMSContext */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Database className="w-5 h-5 text-primary" />
              CMSContext
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h4 className="font-semibold text-foreground mb-3">Usage</h4>
              <pre className="bg-muted p-4 rounded-lg text-sm overflow-x-auto text-foreground">
{`import { useCMS } from '@/contexts/CMSContext';

function MyComponent() {
  const { banners, addBanner, updateBanner, deleteBanner } = useCMS();
  
  // Use the data and methods
  return <div>{banners.length} banners</div>;
}`}
              </pre>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-3">Context Type Definition</h4>
              <pre className="bg-muted p-4 rounded-lg text-sm overflow-x-auto text-foreground">
{`interface CMSContextType {
  // Data Arrays
  banners: Banner[];
  features: Feature[];
  news: NewsItem[];
  navItems: NavItem[];
  notifications: Notification[];

  // Setters (replace entire array)
  setBanners: (banners: Banner[]) => void;
  setFeatures: (features: Feature[]) => void;
  setNews: (news: NewsItem[]) => void;
  setNavItems: (navItems: NavItem[]) => void;
  setNotifications: (notifications: Notification[]) => void;

  // Banner Actions
  addBanner: (banner: Banner) => void;
  updateBanner: (id: string, banner: Partial<Banner>) => void;
  deleteBanner: (id: string) => void;

  // Feature Actions
  addFeature: (feature: Feature) => void;
  updateFeature: (id: string, feature: Partial<Feature>) => void;
  deleteFeature: (id: string) => void;

  // News Actions
  addNews: (news: NewsItem) => void;
  updateNews: (id: string, news: Partial<NewsItem>) => void;
  deleteNews: (id: string) => void;

  // NavItem Actions
  addNavItem: (navItem: NavItem) => void;
  updateNavItem: (id: string, navItem: Partial<NavItem>) => void;
  deleteNavItem: (id: string) => void;

  // Notification Actions
  addNotification: (notification: Notification) => void;
  updateNotification: (id: string, notification: Partial<Notification>) => void;
  deleteNotification: (id: string) => void;
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsAsRead: () => void;
}`}
              </pre>
            </div>
          </CardContent>
        </Card>

        {/* Banner Interface */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Image className="w-5 h-5 text-primary" />
              Banner Interface
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <pre className="bg-muted p-4 rounded-lg text-sm overflow-x-auto text-foreground">
{`interface Banner {
  id: string;           // Unique identifier (UUID)
  title: string;        // Banner headline
  description: string;  // Short description text
  imageUrl: string;     // Full URL to banner image
  actionType: 'none' | 'internal' | 'external';
  actionValue?: string; // Route path or external URL
  order: number;        // Display order in carousel
}`}
            </pre>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="bg-muted">
                    <th className="border border-border p-3 text-left">Method</th>
                    <th className="border border-border p-3 text-left">Parameters</th>
                    <th className="border border-border p-3 text-left">Description</th>
                  </tr>
                </thead>
                <tbody className="text-muted-foreground">
                  <tr>
                    <td className="border border-border p-3 font-mono text-xs">addBanner</td>
                    <td className="border border-border p-3"><code>banner: Banner</code></td>
                    <td className="border border-border p-3">Adds a new banner to the list</td>
                  </tr>
                  <tr>
                    <td className="border border-border p-3 font-mono text-xs">updateBanner</td>
                    <td className="border border-border p-3"><code>id: string, banner: Partial&lt;Banner&gt;</code></td>
                    <td className="border border-border p-3">Updates existing banner by ID</td>
                  </tr>
                  <tr>
                    <td className="border border-border p-3 font-mono text-xs">deleteBanner</td>
                    <td className="border border-border p-3"><code>id: string</code></td>
                    <td className="border border-border p-3">Removes banner by ID</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Feature Interface */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Grid3X3 className="w-5 h-5 text-primary" />
              Feature Interface
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <pre className="bg-muted p-4 rounded-lg text-sm overflow-x-auto text-foreground">
{`interface Feature {
  id: string;           // Unique identifier (UUID)
  name: string;         // Feature display name
  icon: string;         // Lucide icon name (e.g., "Wallet")
  actionType: 'internal' | 'webview';
  actionValue: string;  // Route path or webview URL
  order: number;        // Display order in grid
}`}
            </pre>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="bg-muted">
                    <th className="border border-border p-3 text-left">Method</th>
                    <th className="border border-border p-3 text-left">Parameters</th>
                    <th className="border border-border p-3 text-left">Description</th>
                  </tr>
                </thead>
                <tbody className="text-muted-foreground">
                  <tr>
                    <td className="border border-border p-3 font-mono text-xs">addFeature</td>
                    <td className="border border-border p-3"><code>feature: Feature</code></td>
                    <td className="border border-border p-3">Adds a new feature to the grid</td>
                  </tr>
                  <tr>
                    <td className="border border-border p-3 font-mono text-xs">updateFeature</td>
                    <td className="border border-border p-3"><code>id: string, feature: Partial&lt;Feature&gt;</code></td>
                    <td className="border border-border p-3">Updates existing feature by ID</td>
                  </tr>
                  <tr>
                    <td className="border border-border p-3 font-mono text-xs">deleteFeature</td>
                    <td className="border border-border p-3"><code>id: string</code></td>
                    <td className="border border-border p-3">Removes feature by ID</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* NewsItem Interface */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Newspaper className="w-5 h-5 text-primary" />
              NewsItem Interface
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <pre className="bg-muted p-4 rounded-lg text-sm overflow-x-auto text-foreground">
{`interface NewsItem {
  id: string;           // Unique identifier (UUID)
  title: string;        // Article headline
  content: string;      // HTML content (from rich text editor)
  coverImage: string;   // URL to cover image
  publishedAt: Date;    // Publication date/time
}`}
            </pre>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="bg-muted">
                    <th className="border border-border p-3 text-left">Method</th>
                    <th className="border border-border p-3 text-left">Parameters</th>
                    <th className="border border-border p-3 text-left">Description</th>
                  </tr>
                </thead>
                <tbody className="text-muted-foreground">
                  <tr>
                    <td className="border border-border p-3 font-mono text-xs">addNews</td>
                    <td className="border border-border p-3"><code>news: NewsItem</code></td>
                    <td className="border border-border p-3">Adds a new article</td>
                  </tr>
                  <tr>
                    <td className="border border-border p-3 font-mono text-xs">updateNews</td>
                    <td className="border border-border p-3"><code>id: string, news: Partial&lt;NewsItem&gt;</code></td>
                    <td className="border border-border p-3">Updates existing article by ID</td>
                  </tr>
                  <tr>
                    <td className="border border-border p-3 font-mono text-xs">deleteNews</td>
                    <td className="border border-border p-3"><code>id: string</code></td>
                    <td className="border border-border p-3">Removes article by ID</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* NavItem Interface */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Navigation className="w-5 h-5 text-primary" />
              NavItem Interface
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <pre className="bg-muted p-4 rounded-lg text-sm overflow-x-auto text-foreground">
{`interface NavItem {
  id: string;           // Unique identifier (UUID)
  label: string;        // Navigation item label
  icon: string;         // Lucide icon name
  path: string;         // Route path
  order: number;        // Display order in navigation
}`}
            </pre>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="bg-muted">
                    <th className="border border-border p-3 text-left">Method</th>
                    <th className="border border-border p-3 text-left">Parameters</th>
                    <th className="border border-border p-3 text-left">Description</th>
                  </tr>
                </thead>
                <tbody className="text-muted-foreground">
                  <tr>
                    <td className="border border-border p-3 font-mono text-xs">addNavItem</td>
                    <td className="border border-border p-3"><code>navItem: NavItem</code></td>
                    <td className="border border-border p-3">Adds a new nav item</td>
                  </tr>
                  <tr>
                    <td className="border border-border p-3 font-mono text-xs">updateNavItem</td>
                    <td className="border border-border p-3"><code>id: string, navItem: Partial&lt;NavItem&gt;</code></td>
                    <td className="border border-border p-3">Updates existing nav item by ID</td>
                  </tr>
                  <tr>
                    <td className="border border-border p-3 font-mono text-xs">deleteNavItem</td>
                    <td className="border border-border p-3"><code>id: string</code></td>
                    <td className="border border-border p-3">Removes nav item by ID</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Notification Interface */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="w-5 h-5 text-primary" />
              Notification Interface
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <pre className="bg-muted p-4 rounded-lg text-sm overflow-x-auto text-foreground">
{`interface Notification {
  id: string;           // Unique identifier (UUID)
  title: string;        // Notification title
  message: string;      // Notification body text
  type: 'info' | 'success' | 'warning' | 'error';
  isRead: boolean;      // Read status
  createdAt: Date;      // Creation timestamp
}`}
            </pre>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="bg-muted">
                    <th className="border border-border p-3 text-left">Method</th>
                    <th className="border border-border p-3 text-left">Parameters</th>
                    <th className="border border-border p-3 text-left">Description</th>
                  </tr>
                </thead>
                <tbody className="text-muted-foreground">
                  <tr>
                    <td className="border border-border p-3 font-mono text-xs">addNotification</td>
                    <td className="border border-border p-3"><code>notification: Notification</code></td>
                    <td className="border border-border p-3">Creates a new notification</td>
                  </tr>
                  <tr>
                    <td className="border border-border p-3 font-mono text-xs">markNotificationAsRead</td>
                    <td className="border border-border p-3"><code>id: string</code></td>
                    <td className="border border-border p-3">Marks single notification as read</td>
                  </tr>
                  <tr>
                    <td className="border border-border p-3 font-mono text-xs">markAllNotificationsAsRead</td>
                    <td className="border border-border p-3"><code>none</code></td>
                    <td className="border border-border p-3">Marks all notifications as read</td>
                  </tr>
                  <tr>
                    <td className="border border-border p-3 font-mono text-xs">deleteNotification</td>
                    <td className="border border-border p-3"><code>id: string</code></td>
                    <td className="border border-border p-3">Removes notification by ID</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* AuthContext */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary" />
              AuthContext
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h4 className="font-semibold text-foreground mb-3">Usage</h4>
              <pre className="bg-muted p-4 rounded-lg text-sm overflow-x-auto text-foreground">
{`import { useAuth } from '@/contexts/AuthContext';

function MyComponent() {
  const { isAdminAuthenticated, adminUser, adminLogin, adminLogout } = useAuth();
  
  if (!isAdminAuthenticated) {
    return <LoginForm onSubmit={adminLogin} />;
  }
  
  return <div>Welcome, {adminUser?.name}</div>;
}`}
              </pre>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-3">Context Type Definition</h4>
              <pre className="bg-muted p-4 rounded-lg text-sm overflow-x-auto text-foreground">
{`interface AuthContextType {
  // State
  isAdminAuthenticated: boolean;
  adminUser: AdminUser | null;

  // Methods
  adminLogin: (email: string, password: string) => boolean;
  adminLogout: () => void;
}`}
              </pre>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-3">AdminUser Interface</h4>
              <pre className="bg-muted p-4 rounded-lg text-sm overflow-x-auto text-foreground">
{`interface AdminUser {
  id: string;           // Unique identifier
  name: string;         // Display name
  email: string;        // Login email
  role: 'Super Admin' | 'Banner & News Admin' | 'Features & Nav Admin';
}`}
              </pre>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="bg-muted">
                    <th className="border border-border p-3 text-left">Method</th>
                    <th className="border border-border p-3 text-left">Parameters</th>
                    <th className="border border-border p-3 text-left">Returns</th>
                    <th className="border border-border p-3 text-left">Description</th>
                  </tr>
                </thead>
                <tbody className="text-muted-foreground">
                  <tr>
                    <td className="border border-border p-3 font-mono text-xs">adminLogin</td>
                    <td className="border border-border p-3"><code>email: string, password: string</code></td>
                    <td className="border border-border p-3"><code>boolean</code></td>
                    <td className="border border-border p-3">Authenticates admin user, returns success status</td>
                  </tr>
                  <tr>
                    <td className="border border-border p-3 font-mono text-xs">adminLogout</td>
                    <td className="border border-border p-3"><code>none</code></td>
                    <td className="border border-border p-3"><code>void</code></td>
                    <td className="border border-border p-3">Logs out current admin user</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Theme Hooks */}
        <Card>
          <CardHeader>
            <CardTitle>Theme Hooks</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h4 className="font-semibold text-foreground mb-3">useTheme (Mobile App)</h4>
              <pre className="bg-muted p-4 rounded-lg text-sm overflow-x-auto text-foreground">
{`import { useTheme } from '@/hooks/use-theme';

function MyComponent() {
  const { theme, setTheme } = useTheme();
  
  return (
    <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
      Current: {theme}
    </button>
  );
}

// Storage key: 'app-theme'
// Values: 'light' | 'dark' | 'system'`}
              </pre>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-3">useAdminTheme (CMS)</h4>
              <pre className="bg-muted p-4 rounded-lg text-sm overflow-x-auto text-foreground">
{`// Internal to AdminLayout
function useAdminTheme() {
  const [theme, setThemeState] = useState<'light' | 'dark'>('light');
  
  const toggleTheme = () => {
    setThemeState(prev => prev === 'light' ? 'dark' : 'light');
  };
  
  return { theme, toggleTheme };
}

// Storage key: 'admin-theme'
// Default: 'light'`}
              </pre>
            </div>
          </CardContent>
        </Card>

        {/* Utility Functions */}
        <Card>
          <CardHeader>
            <CardTitle>Utility Functions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="font-semibold text-foreground mb-3">cn (Class Names)</h4>
              <pre className="bg-muted p-4 rounded-lg text-sm overflow-x-auto text-foreground">
{`import { cn } from '@/lib/utils';

// Merges Tailwind classes with conflict resolution
const className = cn(
  'base-class',
  condition && 'conditional-class',
  'another-class'
);`}
              </pre>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
