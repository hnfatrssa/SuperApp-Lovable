import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Download, FileText, Database, Layout, Layers, Workflow, Shield } from 'lucide-react';

export default function FDDPage() {
  const handleDownloadPDF = () => {
    const content = document.getElementById('fdd-content');
    if (content) {
      const printWindow = window.open('', '_blank');
      if (printWindow) {
        printWindow.document.write(`
          <!DOCTYPE html>
          <html>
          <head>
            <title>Functional Design Document - Superapp</title>
            <style>
              body { font-family: Arial, sans-serif; padding: 40px; line-height: 1.6; }
              h1 { color: #1a1a1a; border-bottom: 2px solid #3b82f6; padding-bottom: 10px; }
              h2 { color: #2563eb; margin-top: 30px; }
              h3 { color: #374151; }
              table { width: 100%; border-collapse: collapse; margin: 15px 0; }
              th, td { border: 1px solid #ddd; padding: 10px; text-align: left; }
              th { background: #f3f4f6; }
              .code { background: #f3f4f6; padding: 2px 6px; border-radius: 4px; font-family: monospace; }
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
          <h1 className="text-2xl font-bold text-foreground">Functional Design Document (FDD)</h1>
          <p className="text-muted-foreground">Comprehensive functional specifications for the Superapp system</p>
        </div>
        <Button onClick={handleDownloadPDF} className="gap-2">
          <Download className="w-4 h-4" />
          Download PDF
        </Button>
      </div>

      <div id="fdd-content" className="space-y-6">
        {/* Document Info */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-primary" />
              Document Information
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">Document Version:</span>
                <span className="ml-2 font-medium">1.0.0</span>
              </div>
              <div>
                <span className="text-muted-foreground">Last Updated:</span>
                <span className="ml-2 font-medium">{new Date().toLocaleDateString()}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Project Name:</span>
                <span className="ml-2 font-medium">Superapp Mobile Application</span>
              </div>
              <div>
                <span className="text-muted-foreground">Status:</span>
                <span className="ml-2 font-medium text-green-600">Active Development</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Executive Summary */}
        <Card>
          <CardHeader>
            <CardTitle>1. Executive Summary</CardTitle>
          </CardHeader>
          <CardContent className="prose prose-sm max-w-none">
            <p className="text-muted-foreground">
              The Superapp is a comprehensive mobile-first web application designed to provide users 
              with a unified platform for accessing various services, news, and features. The system 
              consists of two main components: a user-facing Progressive Web Application (PWA) and 
              an administrative Content Management System (CMS).
            </p>
            <div className="bg-muted/50 p-4 rounded-lg mt-4">
              <h4 className="font-semibold text-foreground mb-2">Project Objectives:</h4>
              <ul className="list-disc list-inside text-muted-foreground space-y-1">
                <li>Provide a seamless mobile-first user experience</li>
                <li>Enable dynamic content management without code changes</li>
                <li>Support role-based administration</li>
                <li>Implement responsive design for all screen sizes</li>
                <li>Support offline capabilities through PWA</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Functional Requirements */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Layers className="w-5 h-5 text-primary" />
              2. Functional Requirements
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h4 className="font-semibold text-foreground mb-3">2.1 Mobile Application Features</h4>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-sm">
                  <thead>
                    <tr className="bg-muted">
                      <th className="border border-border p-3 text-left">Feature ID</th>
                      <th className="border border-border p-3 text-left">Feature Name</th>
                      <th className="border border-border p-3 text-left">Description</th>
                      <th className="border border-border p-3 text-left">Priority</th>
                    </tr>
                  </thead>
                  <tbody className="text-muted-foreground">
                    <tr>
                      <td className="border border-border p-3 font-mono text-xs">FR-APP-001</td>
                      <td className="border border-border p-3">Banner Carousel</td>
                      <td className="border border-border p-3">Display rotating promotional banners with auto-play and swipe navigation</td>
                      <td className="border border-border p-3"><span className="text-red-600">High</span></td>
                    </tr>
                    <tr>
                      <td className="border border-border p-3 font-mono text-xs">FR-APP-002</td>
                      <td className="border border-border p-3">Feature Grid</td>
                      <td className="border border-border p-3">Display configurable grid of quick-access feature icons</td>
                      <td className="border border-border p-3"><span className="text-red-600">High</span></td>
                    </tr>
                    <tr>
                      <td className="border border-border p-3 font-mono text-xs">FR-APP-003</td>
                      <td className="border border-border p-3">News Section</td>
                      <td className="border border-border p-3">Display news articles with cover images and full article view</td>
                      <td className="border border-border p-3"><span className="text-red-600">High</span></td>
                    </tr>
                    <tr>
                      <td className="border border-border p-3 font-mono text-xs">FR-APP-004</td>
                      <td className="border border-border p-3">Notifications</td>
                      <td className="border border-border p-3">In-app notification center with read/unread states</td>
                      <td className="border border-border p-3"><span className="text-amber-600">Medium</span></td>
                    </tr>
                    <tr>
                      <td className="border border-border p-3 font-mono text-xs">FR-APP-005</td>
                      <td className="border border-border p-3">Theme Support</td>
                      <td className="border border-border p-3">Light and dark mode with persistent preference</td>
                      <td className="border border-border p-3"><span className="text-amber-600">Medium</span></td>
                    </tr>
                    <tr>
                      <td className="border border-border p-3 font-mono text-xs">FR-APP-006</td>
                      <td className="border border-border p-3">Search</td>
                      <td className="border border-border p-3">Global search across services and content</td>
                      <td className="border border-border p-3"><span className="text-amber-600">Medium</span></td>
                    </tr>
                    <tr>
                      <td className="border border-border p-3 font-mono text-xs">FR-APP-007</td>
                      <td className="border border-border p-3">WebView</td>
                      <td className="border border-border p-3">Embedded web content viewer for external services</td>
                      <td className="border border-border p-3"><span className="text-green-600">Low</span></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-3">2.2 CMS Features</h4>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-sm">
                  <thead>
                    <tr className="bg-muted">
                      <th className="border border-border p-3 text-left">Feature ID</th>
                      <th className="border border-border p-3 text-left">Feature Name</th>
                      <th className="border border-border p-3 text-left">Description</th>
                      <th className="border border-border p-3 text-left">Roles</th>
                    </tr>
                  </thead>
                  <tbody className="text-muted-foreground">
                    <tr>
                      <td className="border border-border p-3 font-mono text-xs">FR-CMS-001</td>
                      <td className="border border-border p-3">Banner Management</td>
                      <td className="border border-border p-3">CRUD operations for promotional banners</td>
                      <td className="border border-border p-3">Super Admin, Banner & News Admin</td>
                    </tr>
                    <tr>
                      <td className="border border-border p-3 font-mono text-xs">FR-CMS-002</td>
                      <td className="border border-border p-3">Feature Management</td>
                      <td className="border border-border p-3">CRUD and reordering of feature grid items</td>
                      <td className="border border-border p-3">Super Admin, Features & Nav Admin</td>
                    </tr>
                    <tr>
                      <td className="border border-border p-3 font-mono text-xs">FR-CMS-003</td>
                      <td className="border border-border p-3">News Management</td>
                      <td className="border border-border p-3">Article creation with rich text editor</td>
                      <td className="border border-border p-3">Super Admin, Banner & News Admin</td>
                    </tr>
                    <tr>
                      <td className="border border-border p-3 font-mono text-xs">FR-CMS-004</td>
                      <td className="border border-border p-3">Navigation Management</td>
                      <td className="border border-border p-3">Configure bottom navigation items</td>
                      <td className="border border-border p-3">Super Admin, Features & Nav Admin</td>
                    </tr>
                    <tr>
                      <td className="border border-border p-3 font-mono text-xs">FR-CMS-005</td>
                      <td className="border border-border p-3">Notifications</td>
                      <td className="border border-border p-3">Create and manage push notifications</td>
                      <td className="border border-border p-3">Super Admin</td>
                    </tr>
                    <tr>
                      <td className="border border-border p-3 font-mono text-xs">FR-CMS-006</td>
                      <td className="border border-border p-3">User Management</td>
                      <td className="border border-border p-3">Admin user account and role management</td>
                      <td className="border border-border p-3">Super Admin</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* User Flows */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Workflow className="w-5 h-5 text-primary" />
              3. User Flows
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h4 className="font-semibold text-foreground mb-3">3.1 Mobile App User Flow</h4>
              <div className="bg-muted/50 p-4 rounded-lg">
                <ol className="list-decimal list-inside text-muted-foreground space-y-2">
                  <li>User opens the application</li>
                  <li>Home screen displays with banners, features, and news preview</li>
                  <li>User can swipe banners or tap for details</li>
                  <li>User taps feature icon to access specific service</li>
                  <li>User navigates via bottom navigation bar</li>
                  <li>User can access notifications via header bell icon</li>
                  <li>User manages profile and theme in Profile section</li>
                </ol>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-3">3.2 CMS Admin Flow</h4>
              <div className="bg-muted/50 p-4 rounded-lg">
                <ol className="list-decimal list-inside text-muted-foreground space-y-2">
                  <li>Admin navigates to /admin and logs in with credentials</li>
                  <li>System validates role and redirects to dashboard</li>
                  <li>Admin sees menu items based on their role permissions</li>
                  <li>Admin can CRUD content in their permitted sections</li>
                  <li>Changes are immediately reflected in the mobile app</li>
                  <li>Admin can toggle theme and logout when done</li>
                </ol>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Data Model */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Database className="w-5 h-5 text-primary" />
              4. Data Model
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="font-semibold text-foreground mb-3">4.1 Core Entities</h4>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="bg-muted/50 p-4 rounded-lg">
                  <h5 className="font-semibold text-foreground mb-2">Banner</h5>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li><code className="bg-muted px-1 rounded">id</code>: string (UUID)</li>
                    <li><code className="bg-muted px-1 rounded">title</code>: string</li>
                    <li><code className="bg-muted px-1 rounded">description</code>: string</li>
                    <li><code className="bg-muted px-1 rounded">imageUrl</code>: string</li>
                    <li><code className="bg-muted px-1 rounded">actionType</code>: enum</li>
                    <li><code className="bg-muted px-1 rounded">actionValue</code>: string</li>
                    <li><code className="bg-muted px-1 rounded">order</code>: number</li>
                  </ul>
                </div>
                <div className="bg-muted/50 p-4 rounded-lg">
                  <h5 className="font-semibold text-foreground mb-2">Feature</h5>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li><code className="bg-muted px-1 rounded">id</code>: string (UUID)</li>
                    <li><code className="bg-muted px-1 rounded">name</code>: string</li>
                    <li><code className="bg-muted px-1 rounded">icon</code>: string</li>
                    <li><code className="bg-muted px-1 rounded">actionType</code>: enum</li>
                    <li><code className="bg-muted px-1 rounded">actionValue</code>: string</li>
                    <li><code className="bg-muted px-1 rounded">order</code>: number</li>
                  </ul>
                </div>
                <div className="bg-muted/50 p-4 rounded-lg">
                  <h5 className="font-semibold text-foreground mb-2">News</h5>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li><code className="bg-muted px-1 rounded">id</code>: string (UUID)</li>
                    <li><code className="bg-muted px-1 rounded">title</code>: string</li>
                    <li><code className="bg-muted px-1 rounded">content</code>: string (HTML)</li>
                    <li><code className="bg-muted px-1 rounded">coverImage</code>: string</li>
                    <li><code className="bg-muted px-1 rounded">publishedAt</code>: Date</li>
                  </ul>
                </div>
                <div className="bg-muted/50 p-4 rounded-lg">
                  <h5 className="font-semibold text-foreground mb-2">Notification</h5>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li><code className="bg-muted px-1 rounded">id</code>: string (UUID)</li>
                    <li><code className="bg-muted px-1 rounded">title</code>: string</li>
                    <li><code className="bg-muted px-1 rounded">message</code>: string</li>
                    <li><code className="bg-muted px-1 rounded">type</code>: enum</li>
                    <li><code className="bg-muted px-1 rounded">isRead</code>: boolean</li>
                    <li><code className="bg-muted px-1 rounded">createdAt</code>: Date</li>
                  </ul>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Security */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary" />
              5. Security Requirements
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="bg-muted">
                    <th className="border border-border p-3 text-left">Requirement ID</th>
                    <th className="border border-border p-3 text-left">Requirement</th>
                    <th className="border border-border p-3 text-left">Implementation</th>
                  </tr>
                </thead>
                <tbody className="text-muted-foreground">
                  <tr>
                    <td className="border border-border p-3 font-mono text-xs">SEC-001</td>
                    <td className="border border-border p-3">Authentication</td>
                    <td className="border border-border p-3">Role-based login with session management</td>
                  </tr>
                  <tr>
                    <td className="border border-border p-3 font-mono text-xs">SEC-002</td>
                    <td className="border border-border p-3">Authorization</td>
                    <td className="border border-border p-3">Role-based access control (RBAC)</td>
                  </tr>
                  <tr>
                    <td className="border border-border p-3 font-mono text-xs">SEC-003</td>
                    <td className="border border-border p-3">Route Protection</td>
                    <td className="border border-border p-3">Protected routes with authentication checks</td>
                  </tr>
                  <tr>
                    <td className="border border-border p-3 font-mono text-xs">SEC-004</td>
                    <td className="border border-border p-3">Input Validation</td>
                    <td className="border border-border p-3">Form validation with Zod schemas</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Non-Functional Requirements */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Layout className="w-5 h-5 text-primary" />
              6. Non-Functional Requirements
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="bg-muted/50 p-4 rounded-lg">
                <h5 className="font-semibold text-foreground mb-2">Performance</h5>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>Initial load time &lt; 3 seconds</li>
                  <li>Page transitions &lt; 300ms</li>
                  <li>Smooth 60fps animations</li>
                </ul>
              </div>
              <div className="bg-muted/50 p-4 rounded-lg">
                <h5 className="font-semibold text-foreground mb-2">Compatibility</h5>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>Modern browsers (Chrome, Safari, Firefox, Edge)</li>
                  <li>iOS 13+ and Android 8+</li>
                  <li>Responsive design (320px - 2560px)</li>
                </ul>
              </div>
              <div className="bg-muted/50 p-4 rounded-lg">
                <h5 className="font-semibold text-foreground mb-2">Accessibility</h5>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>WCAG 2.1 AA compliance target</li>
                  <li>Semantic HTML structure</li>
                  <li>Keyboard navigation support</li>
                </ul>
              </div>
              <div className="bg-muted/50 p-4 rounded-lg">
                <h5 className="font-semibold text-foreground mb-2">Maintainability</h5>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>Component-based architecture</li>
                  <li>TypeScript for type safety</li>
                  <li>Consistent code style with ESLint</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
