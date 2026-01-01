import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Download, Code, Folder, Package, Cpu, Globe, Palette, Server } from 'lucide-react';

export default function TDDPage() {
  const handleDownloadPDF = () => {
    const content = document.getElementById('tdd-content');
    if (content) {
      const printWindow = window.open('', '_blank');
      if (printWindow) {
        printWindow.document.write(`
          <!DOCTYPE html>
          <html>
          <head>
            <title>Technical Design Document - Superapp</title>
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
          <h1 className="text-2xl font-bold text-foreground">Technical Design Document (TDD)</h1>
          <p className="text-muted-foreground">Technical architecture and implementation details</p>
        </div>
        <Button onClick={handleDownloadPDF} className="gap-2">
          <Download className="w-4 h-4" />
          Download PDF
        </Button>
      </div>

      <div id="tdd-content" className="space-y-6">
        {/* Technology Stack */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="w-5 h-5 text-primary" />
              1. Technology Stack
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="bg-muted">
                    <th className="border border-border p-3 text-left">Category</th>
                    <th className="border border-border p-3 text-left">Technology</th>
                    <th className="border border-border p-3 text-left">Version</th>
                    <th className="border border-border p-3 text-left">Purpose</th>
                  </tr>
                </thead>
                <tbody className="text-muted-foreground">
                  <tr>
                    <td className="border border-border p-3 font-semibold">Framework</td>
                    <td className="border border-border p-3">React</td>
                    <td className="border border-border p-3">18.3.1</td>
                    <td className="border border-border p-3">UI component library</td>
                  </tr>
                  <tr>
                    <td className="border border-border p-3 font-semibold">Build Tool</td>
                    <td className="border border-border p-3">Vite</td>
                    <td className="border border-border p-3">Latest</td>
                    <td className="border border-border p-3">Fast development and bundling</td>
                  </tr>
                  <tr>
                    <td className="border border-border p-3 font-semibold">Language</td>
                    <td className="border border-border p-3">TypeScript</td>
                    <td className="border border-border p-3">5.x</td>
                    <td className="border border-border p-3">Type-safe JavaScript</td>
                  </tr>
                  <tr>
                    <td className="border border-border p-3 font-semibold">Styling</td>
                    <td className="border border-border p-3">Tailwind CSS</td>
                    <td className="border border-border p-3">3.x</td>
                    <td className="border border-border p-3">Utility-first CSS framework</td>
                  </tr>
                  <tr>
                    <td className="border border-border p-3 font-semibold">UI Components</td>
                    <td className="border border-border p-3">shadcn/ui</td>
                    <td className="border border-border p-3">Latest</td>
                    <td className="border border-border p-3">Accessible component library</td>
                  </tr>
                  <tr>
                    <td className="border border-border p-3 font-semibold">Routing</td>
                    <td className="border border-border p-3">React Router</td>
                    <td className="border border-border p-3">6.30.1</td>
                    <td className="border border-border p-3">Client-side routing</td>
                  </tr>
                  <tr>
                    <td className="border border-border p-3 font-semibold">State Management</td>
                    <td className="border border-border p-3">React Context</td>
                    <td className="border border-border p-3">Built-in</td>
                    <td className="border border-border p-3">Global state management</td>
                  </tr>
                  <tr>
                    <td className="border border-border p-3 font-semibold">Data Fetching</td>
                    <td className="border border-border p-3">TanStack Query</td>
                    <td className="border border-border p-3">5.x</td>
                    <td className="border border-border p-3">Server state management</td>
                  </tr>
                  <tr>
                    <td className="border border-border p-3 font-semibold">Forms</td>
                    <td className="border border-border p-3">React Hook Form</td>
                    <td className="border border-border p-3">7.x</td>
                    <td className="border border-border p-3">Form handling and validation</td>
                  </tr>
                  <tr>
                    <td className="border border-border p-3 font-semibold">Rich Text</td>
                    <td className="border border-border p-3">TipTap</td>
                    <td className="border border-border p-3">3.x</td>
                    <td className="border border-border p-3">WYSIWYG editor for CMS</td>
                  </tr>
                  <tr>
                    <td className="border border-border p-3 font-semibold">Drag & Drop</td>
                    <td className="border border-border p-3">dnd-kit</td>
                    <td className="border border-border p-3">6.x</td>
                    <td className="border border-border p-3">Sortable lists and grids</td>
                  </tr>
                  <tr>
                    <td className="border border-border p-3 font-semibold">Carousel</td>
                    <td className="border border-border p-3">Embla Carousel</td>
                    <td className="border border-border p-3">8.x</td>
                    <td className="border border-border p-3">Touch-friendly carousel</td>
                  </tr>
                  <tr>
                    <td className="border border-border p-3 font-semibold">Icons</td>
                    <td className="border border-border p-3">Lucide React</td>
                    <td className="border border-border p-3">0.462.0</td>
                    <td className="border border-border p-3">Icon library</td>
                  </tr>
                  <tr>
                    <td className="border border-border p-3 font-semibold">PWA</td>
                    <td className="border border-border p-3">vite-plugin-pwa</td>
                    <td className="border border-border p-3">1.x</td>
                    <td className="border border-border p-3">Service worker and manifest</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Project Structure */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Folder className="w-5 h-5 text-primary" />
              2. Project Structure
            </CardTitle>
          </CardHeader>
          <CardContent>
            <pre className="bg-muted p-4 rounded-lg text-sm overflow-x-auto text-foreground">
{`src/
├── assets/              # Static assets (images, fonts)
├── components/          # Reusable UI components
│   ├── admin/          # CMS-specific components
│   ├── mobile/         # Mobile app components
│   └── ui/             # shadcn/ui components
├── contexts/           # React Context providers
│   ├── AuthContext.tsx # Authentication state
│   └── CMSContext.tsx  # CMS data management
├── hooks/              # Custom React hooks
│   ├── use-mobile.tsx  # Mobile detection
│   ├── use-theme.tsx   # App theme management
│   └── use-toast.ts    # Toast notifications
├── layouts/            # Page layout components
│   ├── AdminLayout.tsx # CMS layout with sidebar
│   └── MobileLayout.tsx# Mobile app shell
├── lib/                # Utility functions
│   ├── mock-data.ts    # Sample data
│   └── utils.ts        # Helper functions
├── pages/              # Route components
│   ├── admin/          # CMS pages
│   └── mobile/         # Mobile app pages
├── App.tsx             # Root component with routes
├── index.css           # Global styles & theme
└── main.tsx            # Application entry point`}
            </pre>
          </CardContent>
        </Card>

        {/* Architecture */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Cpu className="w-5 h-5 text-primary" />
              3. Architecture Overview
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="font-semibold text-foreground mb-3">3.1 Component Architecture</h4>
              <p className="text-muted-foreground mb-4">
                The application follows a component-based architecture with clear separation of concerns:
              </p>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="bg-muted/50 p-4 rounded-lg">
                  <h5 className="font-semibold text-foreground mb-2">Presentation Layer</h5>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• React components (UI rendering)</li>
                    <li>• Tailwind CSS (styling)</li>
                    <li>• shadcn/ui (component library)</li>
                  </ul>
                </div>
                <div className="bg-muted/50 p-4 rounded-lg">
                  <h5 className="font-semibold text-foreground mb-2">State Layer</h5>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• React Context (global state)</li>
                    <li>• TanStack Query (server state)</li>
                    <li>• Local state (useState)</li>
                  </ul>
                </div>
                <div className="bg-muted/50 p-4 rounded-lg">
                  <h5 className="font-semibold text-foreground mb-2">Routing Layer</h5>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• React Router (navigation)</li>
                    <li>• Layout components (wrappers)</li>
                    <li>• Route guards (auth protection)</li>
                  </ul>
                </div>
                <div className="bg-muted/50 p-4 rounded-lg">
                  <h5 className="font-semibold text-foreground mb-2">Data Layer</h5>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• CMSContext (content data)</li>
                    <li>• AuthContext (user auth)</li>
                    <li>• Mock data (development)</li>
                  </ul>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-3">3.2 Data Flow</h4>
              <div className="bg-muted/50 p-4 rounded-lg">
                <ol className="list-decimal list-inside text-muted-foreground space-y-2">
                  <li><strong>CMSContext</strong> provides centralized data store</li>
                  <li>Components consume data via <code className="bg-muted px-1 rounded">useCMS()</code> hook</li>
                  <li>Actions (add, update, delete) update context state</li>
                  <li>React re-renders affected components automatically</li>
                  <li>Mobile app reads same context for real-time updates</li>
                </ol>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Routing */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="w-5 h-5 text-primary" />
              4. Routing Configuration
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="bg-muted">
                    <th className="border border-border p-3 text-left">Route</th>
                    <th className="border border-border p-3 text-left">Component</th>
                    <th className="border border-border p-3 text-left">Layout</th>
                    <th className="border border-border p-3 text-left">Access</th>
                  </tr>
                </thead>
                <tbody className="text-muted-foreground">
                  <tr>
                    <td className="border border-border p-3 font-mono text-xs">/</td>
                    <td className="border border-border p-3">Index → HomePage</td>
                    <td className="border border-border p-3">MobileLayout</td>
                    <td className="border border-border p-3">Public</td>
                  </tr>
                  <tr>
                    <td className="border border-border p-3 font-mono text-xs">/home</td>
                    <td className="border border-border p-3">HomePage</td>
                    <td className="border border-border p-3">MobileLayout</td>
                    <td className="border border-border p-3">Public</td>
                  </tr>
                  <tr>
                    <td className="border border-border p-3 font-mono text-xs">/services</td>
                    <td className="border border-border p-3">ServicesPage</td>
                    <td className="border border-border p-3">MobileLayout</td>
                    <td className="border border-border p-3">Public</td>
                  </tr>
                  <tr>
                    <td className="border border-border p-3 font-mono text-xs">/news</td>
                    <td className="border border-border p-3">NewsPage</td>
                    <td className="border border-border p-3">MobileLayout</td>
                    <td className="border border-border p-3">Public</td>
                  </tr>
                  <tr>
                    <td className="border border-border p-3 font-mono text-xs">/news/:id</td>
                    <td className="border border-border p-3">NewsDetailPage</td>
                    <td className="border border-border p-3">MobileLayout</td>
                    <td className="border border-border p-3">Public</td>
                  </tr>
                  <tr>
                    <td className="border border-border p-3 font-mono text-xs">/admin/login</td>
                    <td className="border border-border p-3">AdminLoginPage</td>
                    <td className="border border-border p-3">None</td>
                    <td className="border border-border p-3">Public</td>
                  </tr>
                  <tr>
                    <td className="border border-border p-3 font-mono text-xs">/admin</td>
                    <td className="border border-border p-3">AdminDashboard</td>
                    <td className="border border-border p-3">AdminLayout</td>
                    <td className="border border-border p-3">Authenticated</td>
                  </tr>
                  <tr>
                    <td className="border border-border p-3 font-mono text-xs">/admin/*</td>
                    <td className="border border-border p-3">Various CMS Pages</td>
                    <td className="border border-border p-3">AdminLayout</td>
                    <td className="border border-border p-3">Role-based</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Theme System */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Palette className="w-5 h-5 text-primary" />
              5. Theme System
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">
              The application implements a dual theme system with separate configurations for the mobile app and CMS:
            </p>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="bg-muted/50 p-4 rounded-lg">
                <h5 className="font-semibold text-foreground mb-2">Mobile App Theme</h5>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Storage key: <code className="bg-muted px-1 rounded">app-theme</code></li>
                  <li>• Default: System preference</li>
                  <li>• Toggle: Profile page</li>
                  <li>• Hook: <code className="bg-muted px-1 rounded">useTheme()</code></li>
                </ul>
              </div>
              <div className="bg-muted/50 p-4 rounded-lg">
                <h5 className="font-semibold text-foreground mb-2">CMS Theme</h5>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Storage key: <code className="bg-muted px-1 rounded">admin-theme</code></li>
                  <li>• Default: Light mode</li>
                  <li>• Toggle: Sidebar header</li>
                  <li>• Hook: <code className="bg-muted px-1 rounded">useAdminTheme()</code></li>
                </ul>
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-3">CSS Variables</h4>
              <pre className="bg-muted p-4 rounded-lg text-sm overflow-x-auto text-foreground">
{`:root {
  --background: 0 0% 100%;
  --foreground: 222.2 84% 4.9%;
  --primary: 222.2 47.4% 11.2%;
  --secondary: 210 40% 96.1%;
  --muted: 210 40% 96.1%;
  --accent: 210 40% 96.1%;
  /* ... additional tokens */
}

.dark {
  --background: 222.2 84% 4.9%;
  --foreground: 210 40% 98%;
  /* ... dark mode overrides */
}`}
              </pre>
            </div>
          </CardContent>
        </Card>

        {/* API Design */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Server className="w-5 h-5 text-primary" />
              6. State Management API
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="font-semibold text-foreground mb-3">6.1 CMSContext API</h4>
              <pre className="bg-muted p-4 rounded-lg text-sm overflow-x-auto text-foreground">
{`interface CMSContextType {
  // Data
  banners: Banner[];
  features: Feature[];
  news: NewsItem[];
  navItems: NavItem[];
  notifications: Notification[];

  // Setters
  setBanners: (banners: Banner[]) => void;
  setFeatures: (features: Feature[]) => void;
  setNews: (news: NewsItem[]) => void;
  setNavItems: (navItems: NavItem[]) => void;
  setNotifications: (notifications: Notification[]) => void;

  // Actions
  addBanner: (banner: Banner) => void;
  updateBanner: (id: string, banner: Partial<Banner>) => void;
  deleteBanner: (id: string) => void;
  // ... similar for other entities
}`}
              </pre>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-3">6.2 AuthContext API</h4>
              <pre className="bg-muted p-4 rounded-lg text-sm overflow-x-auto text-foreground">
{`interface AuthContextType {
  isAdminAuthenticated: boolean;
  adminUser: AdminUser | null;
  adminLogin: (email: string, password: string) => boolean;
  adminLogout: () => void;
}`}
              </pre>
            </div>
          </CardContent>
        </Card>

        {/* Build & Deployment */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Code className="w-5 h-5 text-primary" />
              7. Build & Deployment
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="font-semibold text-foreground mb-3">7.1 Build Commands</h4>
              <pre className="bg-muted p-4 rounded-lg text-sm overflow-x-auto text-foreground">
{`# Development
npm run dev         # Start dev server

# Production
npm run build       # Build for production
npm run preview     # Preview production build

# Quality
npm run lint        # Run ESLint`}
              </pre>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-3">7.2 PWA Configuration</h4>
              <p className="text-muted-foreground">
                The app is configured as a Progressive Web App with:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-1 mt-2">
                <li>Service worker for offline caching</li>
                <li>Web app manifest for installability</li>
                <li>Icons for various device sizes (192x192, 512x512)</li>
                <li>Apple touch icon support</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
