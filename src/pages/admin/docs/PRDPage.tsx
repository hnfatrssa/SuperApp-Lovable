import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Download, FileText, Users, Layers, Smartphone, Monitor, Target, Workflow } from 'lucide-react';

export default function PRDPage() {
  const handleDownloadPDF = () => {
    const content = document.getElementById('prd-content');
    if (content) {
      const printWindow = window.open('', '_blank');
      if (printWindow) {
        printWindow.document.write(`
          <!DOCTYPE html>
          <html>
          <head>
            <title>Product Requirements Document - Superapp</title>
            <style>
              body { font-family: Arial, sans-serif; padding: 40px; line-height: 1.6; }
              h1 { color: #1a1a1a; border-bottom: 2px solid #3b82f6; padding-bottom: 10px; }
              h2 { color: #2563eb; margin-top: 30px; }
              h3 { color: #374151; }
              table { width: 100%; border-collapse: collapse; margin: 15px 0; }
              th, td { border: 1px solid #ddd; padding: 10px; text-align: left; }
              th { background: #f3f4f6; }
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
          <h1 className="text-2xl font-bold text-foreground">Product Requirements Document (PRD)</h1>
          <p className="text-muted-foreground">Detailed product specifications and feature requirements</p>
        </div>
        <Button onClick={handleDownloadPDF} className="gap-2">
          <Download className="w-4 h-4" />
          Download PDF
        </Button>
      </div>

      <div id="prd-content" className="space-y-6">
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
                <span className="text-muted-foreground">Product Name:</span>
                <span className="ml-2 font-medium">Superapp Mobile Platform</span>
              </div>
              <div>
                <span className="text-muted-foreground">Product Owner:</span>
                <span className="ml-2 font-medium">Product Team</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Product Vision */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="w-5 h-5 text-primary" />
              1. Product Vision
            </CardTitle>
          </CardHeader>
          <CardContent className="prose prose-sm max-w-none">
            <p className="text-muted-foreground">
              To create a unified mobile platform that serves as the primary digital touchpoint for users, 
              providing seamless access to services, information, and updates through an intuitive and 
              delightful user experience.
            </p>
            <div className="bg-muted/50 p-4 rounded-lg mt-4">
              <h4 className="font-semibold text-foreground mb-2">Product Goals:</h4>
              <ul className="list-disc list-inside text-muted-foreground space-y-1">
                <li>Deliver a mobile-first, responsive experience</li>
                <li>Enable non-technical content management</li>
                <li>Provide real-time content updates</li>
                <li>Support progressive web app capabilities</li>
                <li>Ensure accessibility and usability standards</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* User Personas */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5 text-primary" />
              2. User Personas
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="bg-muted/50 p-4 rounded-lg">
                <div className="flex items-center gap-3 mb-3">
                  <Smartphone className="w-8 h-8 text-primary" />
                  <div>
                    <h5 className="font-semibold text-foreground">End User - "Mobile Maya"</h5>
                    <p className="text-xs text-muted-foreground">Primary App User</p>
                  </div>
                </div>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li><strong>Demographics:</strong> 25-45 years old, smartphone-native</li>
                  <li><strong>Goals:</strong> Quick access to services, stay informed</li>
                  <li><strong>Pain Points:</strong> Multiple apps, slow loading, outdated info</li>
                  <li><strong>Needs:</strong> Simple navigation, fast performance, notifications</li>
                </ul>
              </div>
              <div className="bg-muted/50 p-4 rounded-lg">
                <div className="flex items-center gap-3 mb-3">
                  <Monitor className="w-8 h-8 text-primary" />
                  <div>
                    <h5 className="font-semibold text-foreground">Content Admin - "Admin Alex"</h5>
                    <p className="text-xs text-muted-foreground">CMS Operator</p>
                  </div>
                </div>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li><strong>Demographics:</strong> 30-50 years old, moderate tech skills</li>
                  <li><strong>Goals:</strong> Publish content quickly, manage campaigns</li>
                  <li><strong>Pain Points:</strong> Complex interfaces, developer dependency</li>
                  <li><strong>Needs:</strong> Intuitive CMS, preview capability, role access</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Feature Specifications */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Layers className="w-5 h-5 text-primary" />
              3. Feature Specifications
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Mobile App Features */}
            <div>
              <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                <Smartphone className="w-4 h-4" />
                3.1 Mobile Application Features
              </h4>
              
              <div className="space-y-4">
                <div className="border border-border rounded-lg p-4">
                  <h5 className="font-semibold text-foreground mb-2">F-001: Banner Carousel</h5>
                  <p className="text-sm text-muted-foreground mb-3">
                    A responsive carousel displaying promotional banners with auto-rotation and swipe navigation.
                  </p>
                  <div className="grid gap-2 text-sm">
                    <div><span className="text-muted-foreground">Priority:</span> <span className="text-red-600 font-medium">P0 - Critical</span></div>
                    <div><span className="text-muted-foreground">Acceptance Criteria:</span></div>
                    <ul className="list-disc list-inside text-muted-foreground ml-4 space-y-1">
                      <li>Displays up to 10 banners in rotation</li>
                      <li>Auto-advances every 5 seconds</li>
                      <li>Supports swipe gestures on mobile</li>
                      <li>Pagination indicators visible</li>
                      <li>Tapping banner triggers configured action</li>
                    </ul>
                  </div>
                </div>

                <div className="border border-border rounded-lg p-4">
                  <h5 className="font-semibold text-foreground mb-2">F-002: Feature Grid</h5>
                  <p className="text-sm text-muted-foreground mb-3">
                    A configurable grid of service icons providing quick access to various features.
                  </p>
                  <div className="grid gap-2 text-sm">
                    <div><span className="text-muted-foreground">Priority:</span> <span className="text-red-600 font-medium">P0 - Critical</span></div>
                    <div><span className="text-muted-foreground">Acceptance Criteria:</span></div>
                    <ul className="list-disc list-inside text-muted-foreground ml-4 space-y-1">
                      <li>Displays icons in responsive grid (4 columns mobile)</li>
                      <li>Each icon shows name and visual indicator</li>
                      <li>Tapping navigates to internal page or webview</li>
                      <li>Order configurable via CMS</li>
                    </ul>
                  </div>
                </div>

                <div className="border border-border rounded-lg p-4">
                  <h5 className="font-semibold text-foreground mb-2">F-003: News Section</h5>
                  <p className="text-sm text-muted-foreground mb-3">
                    A news feed displaying articles with cover images and full article view.
                  </p>
                  <div className="grid gap-2 text-sm">
                    <div><span className="text-muted-foreground">Priority:</span> <span className="text-amber-600 font-medium">P1 - High</span></div>
                    <div><span className="text-muted-foreground">Acceptance Criteria:</span></div>
                    <ul className="list-disc list-inside text-muted-foreground ml-4 space-y-1">
                      <li>Home shows 3 latest articles preview</li>
                      <li>News page shows full list with pagination</li>
                      <li>Article detail page with rich content rendering</li>
                      <li>Cover images displayed with proper aspect ratio</li>
                    </ul>
                  </div>
                </div>

                <div className="border border-border rounded-lg p-4">
                  <h5 className="font-semibold text-foreground mb-2">F-004: Notifications</h5>
                  <p className="text-sm text-muted-foreground mb-3">
                    In-app notification center for alerts and updates.
                  </p>
                  <div className="grid gap-2 text-sm">
                    <div><span className="text-muted-foreground">Priority:</span> <span className="text-amber-600 font-medium">P1 - High</span></div>
                    <div><span className="text-muted-foreground">Acceptance Criteria:</span></div>
                    <ul className="list-disc list-inside text-muted-foreground ml-4 space-y-1">
                      <li>Bell icon with unread count badge</li>
                      <li>Notification list with type indicators</li>
                      <li>Mark individual/all as read</li>
                      <li>Timestamp display for each notification</li>
                    </ul>
                  </div>
                </div>

                <div className="border border-border rounded-lg p-4">
                  <h5 className="font-semibold text-foreground mb-2">F-005: Theme Support</h5>
                  <p className="text-sm text-muted-foreground mb-3">
                    Light and dark mode with user preference persistence.
                  </p>
                  <div className="grid gap-2 text-sm">
                    <div><span className="text-muted-foreground">Priority:</span> <span className="text-green-600 font-medium">P2 - Medium</span></div>
                    <div><span className="text-muted-foreground">Acceptance Criteria:</span></div>
                    <ul className="list-disc list-inside text-muted-foreground ml-4 space-y-1">
                      <li>Toggle available in Profile page</li>
                      <li>Preference saved to localStorage</li>
                      <li>All components respect theme tokens</li>
                      <li>Smooth transition between themes</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* CMS Features */}
            <div>
              <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                <Monitor className="w-4 h-4" />
                3.2 CMS Features
              </h4>
              
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-sm">
                  <thead>
                    <tr className="bg-muted">
                      <th className="border border-border p-3 text-left">Feature</th>
                      <th className="border border-border p-3 text-left">Description</th>
                      <th className="border border-border p-3 text-left">Roles</th>
                      <th className="border border-border p-3 text-left">Priority</th>
                    </tr>
                  </thead>
                  <tbody className="text-muted-foreground">
                    <tr>
                      <td className="border border-border p-3 font-medium">Banner Management</td>
                      <td className="border border-border p-3">Create, edit, delete, reorder banners</td>
                      <td className="border border-border p-3">Super Admin, Banner Admin</td>
                      <td className="border border-border p-3"><span className="text-red-600">P0</span></td>
                    </tr>
                    <tr>
                      <td className="border border-border p-3 font-medium">Feature Management</td>
                      <td className="border border-border p-3">CRUD operations with drag-drop reorder</td>
                      <td className="border border-border p-3">Super Admin, Features Admin</td>
                      <td className="border border-border p-3"><span className="text-red-600">P0</span></td>
                    </tr>
                    <tr>
                      <td className="border border-border p-3 font-medium">News Management</td>
                      <td className="border border-border p-3">Article creation with rich text editor</td>
                      <td className="border border-border p-3">Super Admin, Banner Admin</td>
                      <td className="border border-border p-3"><span className="text-red-600">P0</span></td>
                    </tr>
                    <tr>
                      <td className="border border-border p-3 font-medium">Navigation Config</td>
                      <td className="border border-border p-3">Customize bottom nav items</td>
                      <td className="border border-border p-3">Super Admin, Features Admin</td>
                      <td className="border border-border p-3"><span className="text-amber-600">P1</span></td>
                    </tr>
                    <tr>
                      <td className="border border-border p-3 font-medium">Notifications</td>
                      <td className="border border-border p-3">Create and manage app notifications</td>
                      <td className="border border-border p-3">Super Admin</td>
                      <td className="border border-border p-3"><span className="text-amber-600">P1</span></td>
                    </tr>
                    <tr>
                      <td className="border border-border p-3 font-medium">User Management</td>
                      <td className="border border-border p-3">Admin user CRUD with role assignment</td>
                      <td className="border border-border p-3">Super Admin</td>
                      <td className="border border-border p-3"><span className="text-red-600">P0</span></td>
                    </tr>
                    <tr>
                      <td className="border border-border p-3 font-medium">Documentation</td>
                      <td className="border border-border p-3">Access to system documentation</td>
                      <td className="border border-border p-3">Super Admin</td>
                      <td className="border border-border p-3"><span className="text-green-600">P2</span></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* User Stories */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Workflow className="w-5 h-5 text-primary" />
              4. User Stories
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="bg-muted">
                    <th className="border border-border p-3 text-left">ID</th>
                    <th className="border border-border p-3 text-left">User Story</th>
                    <th className="border border-border p-3 text-left">Priority</th>
                  </tr>
                </thead>
                <tbody className="text-muted-foreground">
                  <tr>
                    <td className="border border-border p-3 font-mono text-xs">US-001</td>
                    <td className="border border-border p-3">As a user, I want to see promotional banners so I can stay informed about offers</td>
                    <td className="border border-border p-3"><span className="text-red-600">P0</span></td>
                  </tr>
                  <tr>
                    <td className="border border-border p-3 font-mono text-xs">US-002</td>
                    <td className="border border-border p-3">As a user, I want quick access to services so I can complete tasks efficiently</td>
                    <td className="border border-border p-3"><span className="text-red-600">P0</span></td>
                  </tr>
                  <tr>
                    <td className="border border-border p-3 font-mono text-xs">US-003</td>
                    <td className="border border-border p-3">As a user, I want to read news articles so I can stay updated</td>
                    <td className="border border-border p-3"><span className="text-amber-600">P1</span></td>
                  </tr>
                  <tr>
                    <td className="border border-border p-3 font-mono text-xs">US-004</td>
                    <td className="border border-border p-3">As a user, I want to receive notifications so I don't miss important updates</td>
                    <td className="border border-border p-3"><span className="text-amber-600">P1</span></td>
                  </tr>
                  <tr>
                    <td className="border border-border p-3 font-mono text-xs">US-005</td>
                    <td className="border border-border p-3">As a user, I want to switch themes so I can use the app comfortably</td>
                    <td className="border border-border p-3"><span className="text-green-600">P2</span></td>
                  </tr>
                  <tr>
                    <td className="border border-border p-3 font-mono text-xs">US-006</td>
                    <td className="border border-border p-3">As an admin, I want to manage banners so I can update promotions</td>
                    <td className="border border-border p-3"><span className="text-red-600">P0</span></td>
                  </tr>
                  <tr>
                    <td className="border border-border p-3 font-mono text-xs">US-007</td>
                    <td className="border border-border p-3">As an admin, I want to publish news so I can keep users informed</td>
                    <td className="border border-border p-3"><span className="text-red-600">P0</span></td>
                  </tr>
                  <tr>
                    <td className="border border-border p-3 font-mono text-xs">US-008</td>
                    <td className="border border-border p-3">As a super admin, I want to manage users so I can control access</td>
                    <td className="border border-border p-3"><span className="text-red-600">P0</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Release Criteria */}
        <Card>
          <CardHeader>
            <CardTitle>5. Release Criteria</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="bg-muted/50 p-4 rounded-lg">
                <h5 className="font-semibold text-foreground mb-2">Must Have (MVP)</h5>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>✓ Banner carousel functional</li>
                  <li>✓ Feature grid with navigation</li>
                  <li>✓ News listing and detail pages</li>
                  <li>✓ CMS for all content types</li>
                  <li>✓ Role-based admin access</li>
                  <li>✓ Mobile-responsive design</li>
                </ul>
              </div>
              <div className="bg-muted/50 p-4 rounded-lg">
                <h5 className="font-semibold text-foreground mb-2">Should Have (v1.1)</h5>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>○ In-app notifications</li>
                  <li>○ Theme switching</li>
                  <li>○ Search functionality</li>
                  <li>○ PWA installation</li>
                  <li>○ Documentation section</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
