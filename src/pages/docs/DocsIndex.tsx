import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BookOpen, Settings, Smartphone, ArrowLeft } from 'lucide-react';

const DocsIndex = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="flex items-center gap-4 mb-4">
            <Link to="/admin">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Admin
              </Button>
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-primary text-primary-foreground flex items-center justify-center">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Documentation</h1>
              <p className="text-muted-foreground">User guides and help resources</p>
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="grid md:grid-cols-2 gap-6">
          {/* CMS Guide Card */}
          <Link to="/docs/cms">
            <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer group">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <Settings className="w-6 h-6" />
                </div>
                <CardTitle>CMS User Guide</CardTitle>
                <CardDescription>
                  Learn how to manage content, banners, features, news, and more through the admin portal
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Managing banners and carousels</li>
                  <li>• Creating and editing features</li>
                  <li>• Publishing news articles</li>
                  <li>• Sending notifications</li>
                  <li>• Configuring navigation</li>
                </ul>
              </CardContent>
            </Card>
          </Link>

          {/* App Guide Card */}
          <Link to="/docs/app">
            <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer group">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <Smartphone className="w-6 h-6" />
                </div>
                <CardTitle>Mobile App User Guide</CardTitle>
                <CardDescription>
                  Discover all the features available in the mobile app and how to use them
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Navigating the home screen</li>
                  <li>• Using services and features</li>
                  <li>• Reading news and updates</li>
                  <li>• Managing notifications</li>
                  <li>• Profile and settings</li>
                </ul>
              </CardContent>
            </Card>
          </Link>
        </div>

        {/* Quick Tips */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="text-lg">Quick Tips</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid sm:grid-cols-2 gap-4 text-sm">
              <div className="p-4 bg-muted rounded-lg">
                <h4 className="font-medium mb-1">🎨 Theme Toggle</h4>
                <p className="text-muted-foreground">Both CMS and App have separate dark/light mode settings. Find the toggle in the header or sidebar.</p>
              </div>
              <div className="p-4 bg-muted rounded-lg">
                <h4 className="font-medium mb-1">📱 PWA Support</h4>
                <p className="text-muted-foreground">Install the app on your device for a native-like experience. Look for "Add to Home Screen" option.</p>
              </div>
              <div className="p-4 bg-muted rounded-lg">
                <h4 className="font-medium mb-1">🔄 Drag & Drop</h4>
                <p className="text-muted-foreground">Reorder banners, features, and navigation items by dragging them to your preferred position.</p>
              </div>
              <div className="p-4 bg-muted rounded-lg">
                <h4 className="font-medium mb-1">🔔 Notifications</h4>
                <p className="text-muted-foreground">Stay updated with important announcements. Login required to view personalized notifications.</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default DocsIndex;
