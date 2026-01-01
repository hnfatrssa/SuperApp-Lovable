import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Download, Smartphone, Home, Search, Bell, User, Newspaper, Grid3X3 } from 'lucide-react';

export default function UserManualAppPage() {
  const handleDownloadPDF = () => {
    // Create printable content
    const content = document.getElementById('manual-content');
    if (content) {
      const printWindow = window.open('', '_blank');
      if (printWindow) {
        printWindow.document.write(`
          <!DOCTYPE html>
          <html>
          <head>
            <title>User Manual - Superapp Mobile Application</title>
            <style>
              body { font-family: Arial, sans-serif; padding: 40px; line-height: 1.6; }
              h1 { color: #1a1a1a; border-bottom: 2px solid #3b82f6; padding-bottom: 10px; }
              h2 { color: #2563eb; margin-top: 30px; }
              h3 { color: #374151; }
              .section { margin-bottom: 30px; }
              ul { padding-left: 20px; }
              li { margin-bottom: 8px; }
              .feature-box { background: #f3f4f6; padding: 15px; border-radius: 8px; margin: 10px 0; }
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
          <h1 className="text-2xl font-bold text-foreground">User Manual - Mobile Application</h1>
          <p className="text-muted-foreground">Complete guide for end users of the Superapp mobile application</p>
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
              <Smartphone className="w-5 h-5 text-primary" />
              1. Introduction
            </CardTitle>
          </CardHeader>
          <CardContent className="prose prose-sm max-w-none">
            <p className="text-muted-foreground">
              Welcome to the Superapp Mobile Application! This comprehensive guide will help you navigate 
              and make the most of all features available in the app. The Superapp is designed to provide 
              a seamless experience for accessing various services, news, and features all in one place.
            </p>
            <div className="bg-muted/50 p-4 rounded-lg mt-4">
              <h4 className="font-semibold text-foreground mb-2">Key Features:</h4>
              <ul className="list-disc list-inside text-muted-foreground space-y-1">
                <li>Dynamic banner carousel with promotional content</li>
                <li>Quick access feature grid for commonly used services</li>
                <li>Latest news and updates section</li>
                <li>Push notifications for important alerts</li>
                <li>User profile management</li>
                <li>Dark/Light theme support</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Home Screen */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Home className="w-5 h-5 text-primary" />
              2. Home Screen
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="font-semibold text-foreground mb-2">2.1 Banner Carousel</h4>
              <p className="text-muted-foreground">
                The top section displays rotating promotional banners. Swipe left or right to browse 
                through different promotions and announcements. Tap on any banner to view more details 
                or access the linked content.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-2">2.2 Feature Grid</h4>
              <p className="text-muted-foreground">
                Below the banners, you'll find a grid of quick-access features. Each icon represents 
                a different service or function. Tap on any feature to access it directly.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-2">2.3 News Section</h4>
              <p className="text-muted-foreground">
                The home screen displays the latest news headlines. Tap "See All" to view the complete 
                news list, or tap on any news item to read the full article.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Navigation */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Grid3X3 className="w-5 h-5 text-primary" />
              3. Bottom Navigation
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">
              The app features a bottom navigation bar with the following sections:
            </p>
            <div className="grid gap-3">
              <div className="bg-muted/50 p-3 rounded-lg">
                <h4 className="font-semibold text-foreground">Home</h4>
                <p className="text-sm text-muted-foreground">Main dashboard with banners, features, and news preview</p>
              </div>
              <div className="bg-muted/50 p-3 rounded-lg">
                <h4 className="font-semibold text-foreground">Services</h4>
                <p className="text-sm text-muted-foreground">Complete list of all available services and features</p>
              </div>
              <div className="bg-muted/50 p-3 rounded-lg">
                <h4 className="font-semibold text-foreground">Search</h4>
                <p className="text-sm text-muted-foreground">Search for services, news, or any content within the app</p>
              </div>
              <div className="bg-muted/50 p-3 rounded-lg">
                <h4 className="font-semibold text-foreground">Profile</h4>
                <p className="text-sm text-muted-foreground">Manage your account settings, preferences, and theme</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* News */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Newspaper className="w-5 h-5 text-primary" />
              4. News & Updates
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">
              Stay informed with the latest news and updates from the Superapp News section.
            </p>
            <div>
              <h4 className="font-semibold text-foreground mb-2">4.1 Browsing News</h4>
              <p className="text-muted-foreground">
                Access the news section from the home screen or through the Services menu. 
                News articles are displayed with cover images, titles, and publication dates.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-2">4.2 Reading Articles</h4>
              <p className="text-muted-foreground">
                Tap on any news item to open the full article. Use the back button to return 
                to the news list.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="w-5 h-5 text-primary" />
              5. Notifications
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">
              The notification center keeps you updated on important alerts and messages.
            </p>
            <div>
              <h4 className="font-semibold text-foreground mb-2">5.1 Accessing Notifications</h4>
              <p className="text-muted-foreground">
                Tap the bell icon in the header to view your notifications. A badge indicates 
                the number of unread notifications.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-2">5.2 Managing Notifications</h4>
              <p className="text-muted-foreground">
                Mark notifications as read by tapping on them. Use "Mark all as read" to clear 
                all unread notifications at once.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Profile & Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="w-5 h-5 text-primary" />
              6. Profile & Settings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="font-semibold text-foreground mb-2">6.1 Theme Settings</h4>
              <p className="text-muted-foreground">
                Toggle between Light and Dark mode from the Profile page. Your preference 
                is saved automatically and persists across sessions.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-2">6.2 Account Management</h4>
              <p className="text-muted-foreground">
                View and update your profile information, manage notification preferences, 
                and access account settings from the Profile section.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-2">6.3 Logout</h4>
              <p className="text-muted-foreground">
                To log out of your account, navigate to the Profile page and tap the Logout button.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Search */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Search className="w-5 h-5 text-primary" />
              7. Search Feature
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">
              Use the search feature to quickly find services, news, or any content within the app.
            </p>
            <div>
              <h4 className="font-semibold text-foreground mb-2">7.1 How to Search</h4>
              <ul className="list-disc list-inside text-muted-foreground space-y-1">
                <li>Tap the Search tab in the bottom navigation</li>
                <li>Enter your search term in the search bar</li>
                <li>Results will appear as you type</li>
                <li>Tap on any result to access the content</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Support */}
        <Card>
          <CardHeader>
            <CardTitle>8. Support & Help</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              If you encounter any issues or need assistance, please contact our support team. 
              You can also access the Help section from the Profile page for FAQs and 
              troubleshooting guides.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
