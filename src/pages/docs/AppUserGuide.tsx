import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { ArrowLeft, Smartphone, Home, Grid3X3, FileText, Bell, User, Search, Download, Moon, Sun, ChevronLeft, ChevronRight, LogIn, Settings } from 'lucide-react';

const AppUserGuide = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Link to="/docs">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Docs
              </Button>
            </Link>
            <div className="flex items-center gap-2">
              <Smartphone className="w-5 h-5 text-green-600" />
              <h1 className="text-lg font-semibold text-foreground">Mobile App User Guide</h1>
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Table of Contents */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-lg">Table of Contents</CardTitle>
          </CardHeader>
          <CardContent>
            <nav className="grid sm:grid-cols-2 gap-2 text-sm">
              <a href="#getting-started" className="text-primary hover:underline">1. Getting Started</a>
              <a href="#home-screen" className="text-primary hover:underline">2. Home Screen</a>
              <a href="#services" className="text-primary hover:underline">3. Services & Features</a>
              <a href="#news" className="text-primary hover:underline">4. News & Updates</a>
              <a href="#notifications" className="text-primary hover:underline">5. Notifications</a>
              <a href="#profile" className="text-primary hover:underline">6. Profile & Settings</a>
              <a href="#search" className="text-primary hover:underline">7. Search</a>
              <a href="#pwa" className="text-primary hover:underline">8. Install as App (PWA)</a>
            </nav>
          </CardContent>
        </Card>

        {/* Sections */}
        <div className="space-y-8">
          {/* Getting Started */}
          <section id="getting-started">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">1</span>
                  Getting Started
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="access">
                    <AccordionTrigger>Accessing the App</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground space-y-2">
                      <p>You can access the app in several ways:</p>
                      <ul className="list-disc list-inside space-y-1 ml-2">
                        <li><strong>Web Browser:</strong> Visit the app URL in any modern browser</li>
                        <li><strong>Installed PWA:</strong> Add to home screen for app-like experience</li>
                        <li><strong>Mobile Device:</strong> Works on iOS and Android devices</li>
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="login">
                    <AccordionTrigger>Logging In</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground space-y-2">
                      <p>To log into your account:</p>
                      <ol className="list-decimal list-inside space-y-1 ml-2">
                        <li>Tap the <User className="w-4 h-4 inline" /> Profile icon in the navigation</li>
                        <li>Tap "Sign In" or "Login"</li>
                        <li>Enter your email and password</li>
                        <li>Tap "Sign In" to access your account</li>
                      </ol>
                      <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-3 mt-3">
                        <p className="text-sm text-blue-800 dark:text-blue-200">
                          <strong>Demo Account:</strong><br />
                          Email: user@example.com<br />
                          Password: user123
                        </p>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="theme">
                    <AccordionTrigger>Theme Settings (Light/Dark Mode)</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground space-y-2">
                      <p>To change the app theme:</p>
                      <ol className="list-decimal list-inside space-y-1 ml-2">
                        <li>Go to your Profile page</li>
                        <li>Find the "Appearance" section</li>
                        <li>Toggle between <Sun className="w-4 h-4 inline" /> Light and <Moon className="w-4 h-4 inline" /> Dark mode</li>
                      </ol>
                      <p className="mt-2">Your preference is saved and remembered for future visits.</p>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>
          </section>

          {/* Home Screen */}
          <section id="home-screen">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">2</span>
                  <Home className="w-5 h-5" />
                  Home Screen
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">The home screen is your central hub for accessing all app features and staying updated.</p>
                
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="carousel">
                    <AccordionTrigger>Banner Carousel</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground space-y-2">
                      <p>At the top of the home screen, you'll find the banner carousel:</p>
                      <ul className="list-disc list-inside space-y-1 ml-2">
                        <li>Swipe left or right to browse banners</li>
                        <li>Tap on a banner to learn more or access linked content</li>
                        <li>Banners rotate automatically every few seconds</li>
                        <li>Dots at the bottom indicate the current slide</li>
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="features">
                    <AccordionTrigger>Feature Grid</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground space-y-2">
                      <p>The feature grid provides quick access to app services:</p>
                      <ul className="list-disc list-inside space-y-1 ml-2">
                        <li>Tap any feature icon to access that service</li>
                        <li>Up to 8 features are displayed on the home screen</li>
                        <li>Tap "More" to see all available features</li>
                        <li>Features may open within the app or in a webview</li>
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="news-preview">
                    <AccordionTrigger>Latest News Section</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground space-y-2">
                      <p>Stay informed with the latest news:</p>
                      <ul className="list-disc list-inside space-y-1 ml-2">
                        <li>Recent news articles are displayed at the bottom</li>
                        <li>Tap an article to read the full content</li>
                        <li>Tap "See All" to view all news articles</li>
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>
          </section>

          {/* Services */}
          <section id="services">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">3</span>
                  <Grid3X3 className="w-5 h-5" />
                  Services & Features
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">Access all available services and features in one place.</p>
                
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="browse">
                    <AccordionTrigger>Browsing All Features</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground space-y-2">
                      <p>To access the full services page:</p>
                      <ol className="list-decimal list-inside space-y-1 ml-2">
                        <li>Tap "More" from the home screen feature grid, OR</li>
                        <li>Tap the Services icon in the bottom navigation</li>
                      </ol>
                      <p className="mt-2">Here you'll find all available features organized in a grid.</p>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="types">
                    <AccordionTrigger>Feature Types</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground space-y-2">
                      <ul className="list-disc list-inside space-y-1 ml-2">
                        <li><strong>Internal Features:</strong> Open pages within the app</li>
                        <li><strong>Webview Features:</strong> Open external websites inside the app</li>
                        <li><strong>Placeholder Features:</strong> Coming soon - not yet available</li>
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="webview">
                    <AccordionTrigger>Using Webview Features</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground space-y-2">
                      <p>When you tap a webview feature:</p>
                      <ul className="list-disc list-inside space-y-1 ml-2">
                        <li>An external website opens inside the app</li>
                        <li>Use the <ChevronLeft className="w-4 h-4 inline" /> back button to return</li>
                        <li>The content loads from an external source</li>
                        <li>Some features may require login on the external site</li>
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>
          </section>

          {/* News */}
          <section id="news">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">4</span>
                  <FileText className="w-5 h-5" />
                  News & Updates
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">Stay informed with the latest news, updates, and announcements.</p>
                
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="browse">
                    <AccordionTrigger>Browsing News</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground space-y-2">
                      <p>To access all news articles:</p>
                      <ol className="list-decimal list-inside space-y-1 ml-2">
                        <li>Tap "See All" from the home screen news section, OR</li>
                        <li>Navigate to the News section from the menu</li>
                      </ol>
                      <p className="mt-2">Articles are listed with their cover image, title, and publication date.</p>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="reading">
                    <AccordionTrigger>Reading Articles</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground space-y-2">
                      <ul className="list-disc list-inside space-y-1 ml-2">
                        <li>Tap any article to open the full content</li>
                        <li>Scroll down to read the complete article</li>
                        <li>Articles may include images and formatted text</li>
                        <li>Use <ChevronLeft className="w-4 h-4 inline" /> back to return to the list</li>
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>
          </section>

          {/* Notifications */}
          <section id="notifications">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">5</span>
                  <Bell className="w-5 h-5" />
                  Notifications
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">Receive important updates and alerts through the notification center.</p>
                
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="access">
                    <AccordionTrigger>Accessing Notifications</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground space-y-2">
                      <p>To view your notifications:</p>
                      <ol className="list-decimal list-inside space-y-1 ml-2">
                        <li>Tap the <Bell className="w-4 h-4 inline" /> bell icon in the header</li>
                        <li>A badge shows the number of unread notifications</li>
                      </ol>
                      <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-lg p-3 mt-3">
                        <p className="text-sm text-amber-800 dark:text-amber-200">
                          <strong>Note:</strong> You must be logged in to view notifications.
                        </p>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="types">
                    <AccordionTrigger>Notification Types</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground space-y-2">
                      <ul className="list-disc list-inside space-y-1 ml-2">
                        <li><strong>Info (Blue):</strong> General information and tips</li>
                        <li><strong>Success (Green):</strong> Positive updates and confirmations</li>
                        <li><strong>Warning (Yellow):</strong> Important notices</li>
                        <li><strong>Alert (Red):</strong> Urgent messages requiring attention</li>
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="actions">
                    <AccordionTrigger>Notification Actions</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground space-y-2">
                      <ul className="list-disc list-inside space-y-1 ml-2">
                        <li>Tap a notification to mark it as read</li>
                        <li>Some notifications have action buttons</li>
                        <li>Tap "Learn More" to get additional details</li>
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>
          </section>

          {/* Profile */}
          <section id="profile">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">6</span>
                  <User className="w-5 h-5" />
                  Profile & Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">Manage your account, preferences, and app settings.</p>
                
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="profile">
                    <AccordionTrigger>Viewing Your Profile</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground space-y-2">
                      <p>Access your profile by tapping the <User className="w-4 h-4 inline" /> Profile icon in the navigation.</p>
                      <p className="mt-2">Your profile displays:</p>
                      <ul className="list-disc list-inside space-y-1 ml-2">
                        <li>Profile picture and name</li>
                        <li>Email address</li>
                        <li>Account settings and options</li>
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="settings">
                    <AccordionTrigger>Account Settings</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground space-y-2">
                      <p>Available settings include:</p>
                      <ul className="list-disc list-inside space-y-1 ml-2">
                        <li><strong>Edit Profile:</strong> Update your personal information</li>
                        <li><strong>Appearance:</strong> Toggle light/dark theme</li>
                        <li><strong>Privacy & Security:</strong> Manage account security</li>
                        <li><strong>Language:</strong> Change app language</li>
                        <li><strong>Notifications:</strong> Manage notification preferences</li>
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="admin">
                    <AccordionTrigger>Admin Portal Access</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground space-y-2">
                      <p>If you're an admin user:</p>
                      <ul className="list-disc list-inside space-y-1 ml-2">
                        <li>A <Settings className="w-4 h-4 inline" /> "Admin Portal" option appears in your profile</li>
                        <li>Tap it to access the CMS admin interface</li>
                        <li>Only available for users with admin privileges</li>
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="logout">
                    <AccordionTrigger>Signing Out</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground space-y-2">
                      <p>To sign out of your account:</p>
                      <ol className="list-decimal list-inside space-y-1 ml-2">
                        <li>Go to your Profile page</li>
                        <li>Scroll down to find "Sign Out"</li>
                        <li>Tap to log out of your account</li>
                      </ol>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>
          </section>

          {/* Search */}
          <section id="search">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">7</span>
                  <Search className="w-5 h-5" />
                  Search
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">Quickly find features, news, and content within the app.</p>
                
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="using">
                    <AccordionTrigger>Using Search</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground space-y-2">
                      <ol className="list-decimal list-inside space-y-1 ml-2">
                        <li>Tap the <Search className="w-4 h-4 inline" /> search icon in the header</li>
                        <li>Type your search query</li>
                        <li>Results appear as you type</li>
                        <li>Tap a result to navigate directly</li>
                      </ol>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="results">
                    <AccordionTrigger>Search Results</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground space-y-2">
                      <p>Search finds matches in:</p>
                      <ul className="list-disc list-inside space-y-1 ml-2">
                        <li>Feature names and descriptions</li>
                        <li>News article titles</li>
                        <li>Service labels</li>
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="tips">
                    <AccordionTrigger>Search Tips</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground space-y-2">
                      <ul className="list-disc list-inside space-y-1 ml-2">
                        <li>Use simple, short keywords</li>
                        <li>Search is not case-sensitive</li>
                        <li>Try different terms if no results appear</li>
                        <li>Clear the search to see all content again</li>
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>
          </section>

          {/* PWA Installation */}
          <section id="pwa">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">8</span>
                  <Download className="w-5 h-5" />
                  Install as App (PWA)
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">Install the app on your device for a native-like experience with quick access from your home screen.</p>
                
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="benefits">
                    <AccordionTrigger>Benefits of Installing</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground space-y-2">
                      <ul className="list-disc list-inside space-y-1 ml-2">
                        <li>Launch directly from your home screen</li>
                        <li>Full-screen experience without browser UI</li>
                        <li>Faster loading times</li>
                        <li>Works offline for cached content</li>
                        <li>Receive push notifications (when enabled)</li>
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="ios">
                    <AccordionTrigger>Installing on iOS (iPhone/iPad)</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground space-y-2">
                      <ol className="list-decimal list-inside space-y-1 ml-2">
                        <li>Open the app in Safari browser</li>
                        <li>Tap the Share button (square with arrow)</li>
                        <li>Scroll down and tap "Add to Home Screen"</li>
                        <li>Enter a name for the app</li>
                        <li>Tap "Add" to install</li>
                      </ol>
                      <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-3 mt-3">
                        <p className="text-sm text-blue-800 dark:text-blue-200">
                          <strong>Note:</strong> PWA installation only works in Safari on iOS devices.
                        </p>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="android">
                    <AccordionTrigger>Installing on Android</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground space-y-2">
                      <ol className="list-decimal list-inside space-y-1 ml-2">
                        <li>Open the app in Chrome browser</li>
                        <li>You may see an "Install" banner at the bottom</li>
                        <li>Or tap the three-dot menu (⋮) in Chrome</li>
                        <li>Select "Add to Home screen" or "Install app"</li>
                        <li>Confirm the installation</li>
                      </ol>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="desktop">
                    <AccordionTrigger>Installing on Desktop</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground space-y-2">
                      <p>In Chrome, Edge, or other supported browsers:</p>
                      <ol className="list-decimal list-inside space-y-1 ml-2">
                        <li>Look for the install icon in the address bar</li>
                        <li>Click it and confirm "Install"</li>
                        <li>The app will open in its own window</li>
                        <li>Find it in your applications or Start menu</li>
                      </ol>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>

                <div className="bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-lg p-3">
                  <p className="text-sm text-green-800 dark:text-green-200">
                    <strong>Tip:</strong> You can also access the install guide from the app by navigating to the Install page in the menu.
                  </p>
                </div>
              </CardContent>
            </Card>
          </section>
        </div>

        {/* Footer Navigation */}
        <div className="mt-8 flex justify-between">
          <Link to="/docs/cms">
            <Button variant="outline">
              <ArrowLeft className="w-4 h-4 mr-2" />
              CMS Guide
            </Button>
          </Link>
          <Link to="/docs">
            <Button>
              Back to Docs
              <ArrowLeft className="w-4 h-4 ml-2 rotate-180" />
            </Button>
          </Link>
        </div>
      </main>
    </div>
  );
};

export default AppUserGuide;
