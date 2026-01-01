import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Download, LayoutDashboard, Image, Grid3X3, Newspaper, Bell, Navigation, Users, Shield } from 'lucide-react';

export default function UserManualCMSPage() {
  const handleDownloadPDF = () => {
    const content = document.getElementById('manual-content');
    if (content) {
      const printWindow = window.open('', '_blank');
      if (printWindow) {
        printWindow.document.write(`
          <!DOCTYPE html>
          <html>
          <head>
            <title>User Manual - Superapp CMS</title>
            <style>
              body { font-family: Arial, sans-serif; padding: 40px; line-height: 1.6; }
              h1 { color: #1a1a1a; border-bottom: 2px solid #3b82f6; padding-bottom: 10px; }
              h2 { color: #2563eb; margin-top: 30px; }
              h3 { color: #374151; }
              .section { margin-bottom: 30px; }
              ul { padding-left: 20px; }
              li { margin-bottom: 8px; }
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
          <h1 className="text-2xl font-bold text-foreground">User Manual - CMS Administration</h1>
          <p className="text-muted-foreground">Complete guide for Content Management System administrators</p>
        </div>
        <Button onClick={handleDownloadPDF} className="gap-2">
          <Download className="w-4 h-4" />
          Download PDF
        </Button>
      </div>

      <div id="manual-content" className="space-y-6">
        {/* Introduction */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <LayoutDashboard className="w-5 h-5 text-primary" />
              1. Introduction
            </CardTitle>
          </CardHeader>
          <CardContent className="prose prose-sm max-w-none">
            <p className="text-muted-foreground">
              The Superapp Content Management System (CMS) allows administrators to manage all 
              content displayed in the mobile application. This includes banners, features, news, 
              navigation items, notifications, and user management.
            </p>
            <div className="bg-muted/50 p-4 rounded-lg mt-4">
              <h4 className="font-semibold text-foreground mb-2">CMS Capabilities:</h4>
              <ul className="list-disc list-inside text-muted-foreground space-y-1">
                <li>Manage promotional banners and carousel content</li>
                <li>Configure feature grid items and their actions</li>
                <li>Create and publish news articles</li>
                <li>Customize bottom navigation items</li>
                <li>Send push notifications to users</li>
                <li>Manage admin user accounts and roles</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* User Roles */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary" />
              2. User Roles & Permissions
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">
              The CMS implements role-based access control with three distinct roles:
            </p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="bg-muted">
                    <th className="border border-border p-3 text-left font-semibold">Role</th>
                    <th className="border border-border p-3 text-left font-semibold">Access Level</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-border p-3">
                      <span className="inline-flex px-2 py-1 text-xs rounded bg-red-500/10 text-red-600 font-medium">Super Admin</span>
                    </td>
                    <td className="border border-border p-3 text-muted-foreground">
                      Full access to all CMS features including user management, notifications, and documentation
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-border p-3">
                      <span className="inline-flex px-2 py-1 text-xs rounded bg-amber-500/10 text-amber-600 font-medium">Banner & News Admin</span>
                    </td>
                    <td className="border border-border p-3 text-muted-foreground">
                      Access to Banners and News management only
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-border p-3">
                      <span className="inline-flex px-2 py-1 text-xs rounded bg-emerald-500/10 text-emerald-600 font-medium">Features & Nav Admin</span>
                    </td>
                    <td className="border border-border p-3 text-muted-foreground">
                      Access to Features and Navigation management only
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Dashboard */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <LayoutDashboard className="w-5 h-5 text-primary" />
              3. Dashboard
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">
              The Dashboard provides an overview of all content statistics and quick access to common actions.
            </p>
            <div>
              <h4 className="font-semibold text-foreground mb-2">3.1 Statistics Cards</h4>
              <p className="text-muted-foreground">
                View counts for total banners, features, news articles, and notifications at a glance.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-2">3.2 Quick Actions</h4>
              <p className="text-muted-foreground">
                Access commonly used functions like adding new content directly from the dashboard.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Banner Management */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Image className="w-5 h-5 text-primary" />
              4. Banner Management
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="font-semibold text-foreground mb-2">4.1 Creating Banners</h4>
              <ul className="list-disc list-inside text-muted-foreground space-y-1">
                <li>Click "Add Banner" to create a new banner</li>
                <li>Enter title, description, and image URL</li>
                <li>Configure action type (none, internal link, or external URL)</li>
                <li>Set banner order for carousel positioning</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-2">4.2 Editing & Deleting</h4>
              <p className="text-muted-foreground">
                Use the action buttons on each banner card to edit or delete existing banners. 
                Changes are reflected immediately in the mobile app.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Feature Management */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Grid3X3 className="w-5 h-5 text-primary" />
              5. Feature Management
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="font-semibold text-foreground mb-2">5.1 Adding Features</h4>
              <ul className="list-disc list-inside text-muted-foreground space-y-1">
                <li>Click "Add Feature" to create a new feature icon</li>
                <li>Enter feature name and select an icon</li>
                <li>Configure action (internal page or webview URL)</li>
                <li>Drag and drop to reorder features in the grid</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-2">5.2 Icon Selection</h4>
              <p className="text-muted-foreground">
                Choose from a library of icons to represent each feature. Icons should be 
                intuitive and clearly represent the feature's function.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* News Management */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Newspaper className="w-5 h-5 text-primary" />
              6. News Management
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="font-semibold text-foreground mb-2">6.1 Creating Articles</h4>
              <ul className="list-disc list-inside text-muted-foreground space-y-1">
                <li>Click "Add News" to create a new article</li>
                <li>Enter title and cover image URL</li>
                <li>Use the rich text editor to compose the article content</li>
                <li>Support for formatting, links, and embedded images</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-2">6.2 Rich Text Editor</h4>
              <p className="text-muted-foreground">
                The editor supports bold, italic, headings, lists, links, and images. 
                Use the toolbar buttons to format your content.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Navigation Management */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Navigation className="w-5 h-5 text-primary" />
              7. Navigation Management
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">
              Manage the bottom navigation bar items displayed in the mobile app.
            </p>
            <div>
              <h4 className="font-semibold text-foreground mb-2">7.1 Configuring Items</h4>
              <ul className="list-disc list-inside text-muted-foreground space-y-1">
                <li>Edit existing navigation items or add new ones</li>
                <li>Select icons and configure destination routes</li>
                <li>Reorder items using drag and drop</li>
                <li>Maximum of 5 navigation items recommended</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="w-5 h-5 text-primary" />
              8. Notifications
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="font-semibold text-foreground mb-2">8.1 Sending Notifications</h4>
              <ul className="list-disc list-inside text-muted-foreground space-y-1">
                <li>Create notifications with title and message</li>
                <li>Select notification type (info, warning, success, etc.)</li>
                <li>Notifications are delivered to all app users</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* User Management */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5 text-primary" />
              9. User Management
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">
              Super Admins can manage CMS user accounts and assign roles.
            </p>
            <div>
              <h4 className="font-semibold text-foreground mb-2">9.1 Adding Users</h4>
              <ul className="list-disc list-inside text-muted-foreground space-y-1">
                <li>Create new admin accounts with name, email, and password</li>
                <li>Assign appropriate role based on responsibilities</li>
                <li>Users can log in immediately after creation</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-2">9.2 Managing Roles</h4>
              <p className="text-muted-foreground">
                Edit user roles as responsibilities change. Removing a user's account 
                immediately revokes their CMS access.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Theme Settings */}
        <Card>
          <CardHeader>
            <CardTitle>10. Theme Settings</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              The CMS supports both Light and Dark modes. Toggle the theme using the 
              sun/moon icon in the sidebar header. The CMS theme preference is saved 
              separately from the mobile app theme.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
