import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { ArrowLeft, Settings, Image, Grid3X3, FileText, Bell, Navigation, Users, LayoutDashboard, GripVertical, Eye, EyeOff, Pencil, Trash2, Plus, Moon, Sun } from 'lucide-react';

const CMSUserGuide = () => {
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
              <Settings className="w-5 h-5 text-blue-600" />
              <h1 className="text-lg font-semibold text-foreground">CMS User Guide</h1>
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
              <a href="#dashboard" className="text-primary hover:underline">2. Dashboard Overview</a>
              <a href="#banners" className="text-primary hover:underline">3. Managing Banners</a>
              <a href="#features" className="text-primary hover:underline">4. Managing Features</a>
              <a href="#news" className="text-primary hover:underline">5. Managing News</a>
              <a href="#notifications" className="text-primary hover:underline">6. Managing Notifications</a>
              <a href="#navigation" className="text-primary hover:underline">7. Managing Navigation</a>
              <a href="#users" className="text-primary hover:underline">8. User Management</a>
              <a href="#best-practices" className="text-primary hover:underline">9. Best Practices</a>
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
                  <AccordionItem value="login">
                    <AccordionTrigger>Logging into the Admin Portal</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground space-y-2">
                      <p>To access the CMS admin portal:</p>
                      <ol className="list-decimal list-inside space-y-1 ml-2">
                        <li>Navigate to <code className="bg-muted px-1 rounded">/admin/login</code></li>
                        <li>Enter your admin credentials (email and password)</li>
                        <li>Click "Sign In" to access the dashboard</li>
                      </ol>
                      <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-3 mt-3">
                        <p className="text-sm text-blue-800 dark:text-blue-200">
                          <strong>Demo Credentials:</strong><br />
                          Super Admin: admin@example.com / admin123<br />
                          Content Manager: content@example.com / content123
                        </p>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="theme">
                    <AccordionTrigger>Theme Toggle (Light/Dark Mode)</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground space-y-2">
                      <p>The CMS has its own independent theme setting:</p>
                      <ul className="list-disc list-inside space-y-1 ml-2">
                        <li>Find the theme toggle button in the sidebar header (next to "Superapp CMS")</li>
                        <li>Click <Sun className="w-4 h-4 inline" /> for light mode or <Moon className="w-4 h-4 inline" /> for dark mode</li>
                        <li>Your preference is saved automatically</li>
                        <li>The CMS theme is separate from the mobile app theme</li>
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="navigation">
                    <AccordionTrigger>Navigating the Admin Interface</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground space-y-2">
                      <p>The admin interface consists of:</p>
                      <ul className="list-disc list-inside space-y-1 ml-2">
                        <li><strong>Sidebar:</strong> Main navigation menu with all content sections</li>
                        <li><strong>Header:</strong> Shows current section, mobile menu toggle, and theme switch</li>
                        <li><strong>Content Area:</strong> Main workspace for managing content</li>
                        <li><strong>User Section:</strong> Bottom of sidebar shows your profile and logout option</li>
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>
          </section>

          {/* Dashboard */}
          <section id="dashboard">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">2</span>
                  <LayoutDashboard className="w-5 h-5" />
                  Dashboard Overview
                </CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground space-y-3">
                <p>The dashboard provides a quick overview of your content:</p>
                <ul className="list-disc list-inside space-y-1 ml-2">
                  <li><strong>Statistics Cards:</strong> View counts for banners, features, news, and notifications</li>
                  <li><strong>Quick Actions:</strong> Fast access to common tasks</li>
                  <li><strong>Recent Activity:</strong> See latest content updates</li>
                </ul>
                <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-lg p-3">
                  <p className="text-sm text-amber-800 dark:text-amber-200">
                    <strong>Note:</strong> Dashboard access may be limited based on your user role. Super Admins see all statistics.
                  </p>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Banners */}
          <section id="banners">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">3</span>
                  <Image className="w-5 h-5" />
                  Managing Banners
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">Banners appear in the carousel on the app's home screen. They're perfect for promotions, announcements, and featured content.</p>
                
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="create">
                    <AccordionTrigger>Creating a New Banner</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground space-y-2">
                      <ol className="list-decimal list-inside space-y-1 ml-2">
                        <li>Click the <Plus className="w-4 h-4 inline" /> "Add Banner" button</li>
                        <li>Fill in the required fields:
                          <ul className="list-disc list-inside ml-4 mt-1">
                            <li><strong>Title:</strong> Main heading text</li>
                            <li><strong>Subtitle:</strong> Supporting description</li>
                            <li><strong>Image URL:</strong> Link to the banner image</li>
                          </ul>
                        </li>
                        <li>Configure the link settings:
                          <ul className="list-disc list-inside ml-4 mt-1">
                            <li><strong>Internal:</strong> Navigate within the app</li>
                            <li><strong>Webview:</strong> Open URL inside the app</li>
                            <li><strong>External:</strong> Open in device browser</li>
                          </ul>
                        </li>
                        <li>Click "Save" to create the banner</li>
                      </ol>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="edit">
                    <AccordionTrigger>Editing Banners</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground space-y-2">
                      <ul className="list-disc list-inside space-y-1 ml-2">
                        <li>Click the <Pencil className="w-4 h-4 inline" /> edit icon on any banner</li>
                        <li>Modify the fields as needed</li>
                        <li>Click "Save" to apply changes</li>
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="reorder">
                    <AccordionTrigger>Reordering Banners</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground space-y-2">
                      <p>Banners can be reordered using drag and drop:</p>
                      <ul className="list-disc list-inside space-y-1 ml-2">
                        <li>Look for the <GripVertical className="w-4 h-4 inline" /> drag handle on the left side</li>
                        <li>Click and hold the handle</li>
                        <li>Drag the banner to its new position</li>
                        <li>Release to drop - order is saved automatically</li>
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="visibility">
                    <AccordionTrigger>Toggle Visibility</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground space-y-2">
                      <ul className="list-disc list-inside space-y-1 ml-2">
                        <li>Click <Eye className="w-4 h-4 inline" /> to hide a banner (changes to <EyeOff className="w-4 h-4 inline" />)</li>
                        <li>Hidden banners won't appear in the app carousel</li>
                        <li>Click again to make visible</li>
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="delete">
                    <AccordionTrigger>Deleting Banners</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground space-y-2">
                      <ul className="list-disc list-inside space-y-1 ml-2">
                        <li>Click the <Trash2 className="w-4 h-4 inline text-destructive" /> delete icon</li>
                        <li>Confirm the deletion in the dialog</li>
                        <li>This action cannot be undone</li>
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>

                <div className="bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-lg p-3">
                  <p className="text-sm text-green-800 dark:text-green-200">
                    <strong>Tip:</strong> For best results, use banner images with a 16:9 aspect ratio (e.g., 1920×1080 pixels).
                  </p>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Features */}
          <section id="features">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">4</span>
                  <Grid3X3 className="w-5 h-5" />
                  Managing Features
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">Features are the quick-access icons displayed in a grid on the home screen. They provide shortcuts to various app sections or external services.</p>
                
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="create">
                    <AccordionTrigger>Creating a New Feature</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground space-y-2">
                      <ol className="list-decimal list-inside space-y-1 ml-2">
                        <li>Click "Add Feature" button</li>
                        <li>Configure the feature:
                          <ul className="list-disc list-inside ml-4 mt-1">
                            <li><strong>Label:</strong> Short name displayed under the icon</li>
                            <li><strong>Description:</strong> Brief explanation of the feature</li>
                            <li><strong>Icon Type:</strong> Choose Lucide icon or custom image URL</li>
                            <li><strong>Background Color:</strong> Color for the icon background</li>
                            <li><strong>Shape:</strong> Circle or Square icon container</li>
                          </ul>
                        </li>
                        <li>Set the open type:
                          <ul className="list-disc list-inside ml-4 mt-1">
                            <li><strong>Placeholder:</strong> Shows a "coming soon" message</li>
                            <li><strong>Webview:</strong> Opens a URL inside the app</li>
                          </ul>
                        </li>
                        <li>Save the feature</li>
                      </ol>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="visibility">
                    <AccordionTrigger>Feature Visibility Rules</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground space-y-2">
                      <ul className="list-disc list-inside space-y-1 ml-2">
                        <li><strong>Maximum 8 visible:</strong> Only the first 8 visible features show on home</li>
                        <li><strong>"More" button:</strong> Automatically appears when more than 8 features exist</li>
                        <li><strong>Services page:</strong> Shows all visible features</li>
                        <li>Hidden features can be prepared in advance without affecting the app</li>
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="icons">
                    <AccordionTrigger>Icon Configuration</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground space-y-2">
                      <p><strong>Lucide Icons:</strong></p>
                      <ul className="list-disc list-inside space-y-1 ml-2">
                        <li>Choose from hundreds of built-in icons</li>
                        <li>Enter the icon name (e.g., "Wallet", "CreditCard", "Gift")</li>
                        <li>View available icons at <a href="https://lucide.dev/icons" target="_blank" rel="noopener" className="text-primary hover:underline">lucide.dev/icons</a></li>
                      </ul>
                      <p className="mt-2"><strong>Custom Image:</strong></p>
                      <ul className="list-disc list-inside space-y-1 ml-2">
                        <li>Provide a direct URL to an image</li>
                        <li>Best size: 48×48 or 64×64 pixels</li>
                        <li>PNG with transparency recommended</li>
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>

                <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-lg p-3">
                  <p className="text-sm text-amber-800 dark:text-amber-200">
                    <strong>Important:</strong> Keep feature labels short (1-2 words) for best display on mobile devices.
                  </p>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* News */}
          <section id="news">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">5</span>
                  <FileText className="w-5 h-5" />
                  Managing News
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">Create and manage news articles to keep your users informed about updates, announcements, and important information.</p>
                
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="create">
                    <AccordionTrigger>Creating News Articles</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground space-y-2">
                      <ol className="list-decimal list-inside space-y-1 ml-2">
                        <li>Click "Add News" button</li>
                        <li>Fill in the article details:
                          <ul className="list-disc list-inside ml-4 mt-1">
                            <li><strong>Title:</strong> Headline of the article</li>
                            <li><strong>Cover Image URL:</strong> Featured image for the article</li>
                            <li><strong>Content:</strong> Full article body using the rich text editor</li>
                          </ul>
                        </li>
                        <li>Set the status:
                          <ul className="list-disc list-inside ml-4 mt-1">
                            <li><strong>Draft:</strong> Save for later, not visible to users</li>
                            <li><strong>Published:</strong> Live and visible in the app</li>
                          </ul>
                        </li>
                        <li>Save the article</li>
                      </ol>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="editor">
                    <AccordionTrigger>Using the Rich Text Editor</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground space-y-2">
                      <p>The editor supports:</p>
                      <ul className="list-disc list-inside space-y-1 ml-2">
                        <li><strong>Text formatting:</strong> Bold, italic, underline</li>
                        <li><strong>Headings:</strong> Multiple heading levels</li>
                        <li><strong>Lists:</strong> Bullet and numbered lists</li>
                        <li><strong>Links:</strong> Add hyperlinks to text</li>
                        <li><strong>Images:</strong> Insert images via URL</li>
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="status">
                    <AccordionTrigger>Draft vs Published</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground space-y-2">
                      <ul className="list-disc list-inside space-y-1 ml-2">
                        <li><strong>Draft:</strong> Article is saved but not visible to app users</li>
                        <li><strong>Published:</strong> Article is live and appears in the news feed</li>
                        <li>You can switch between statuses at any time</li>
                        <li>Draft articles are marked with a badge in the CMS list</li>
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>

                <div className="bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-lg p-3">
                  <p className="text-sm text-green-800 dark:text-green-200">
                    <strong>Tip:</strong> Use cover images with a 16:9 or 4:3 aspect ratio for consistent display across devices.
                  </p>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Notifications */}
          <section id="notifications">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">6</span>
                  <Bell className="w-5 h-5" />
                  Managing Notifications
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">Send notifications to keep users informed about important updates, alerts, and announcements.</p>
                
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="create">
                    <AccordionTrigger>Creating Notifications</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground space-y-2">
                      <ol className="list-decimal list-inside space-y-1 ml-2">
                        <li>Click "Add Notification" button</li>
                        <li>Configure the notification:
                          <ul className="list-disc list-inside ml-4 mt-1">
                            <li><strong>Title:</strong> Short, attention-grabbing headline</li>
                            <li><strong>Message:</strong> Detailed notification content</li>
                            <li><strong>Type:</strong> Info, Success, Warning, or Alert</li>
                            <li><strong>Action Link:</strong> Optional URL for "Learn More" button</li>
                          </ul>
                        </li>
                        <li>Save to send the notification</li>
                      </ol>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="types">
                    <AccordionTrigger>Notification Types</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground space-y-2">
                      <ul className="list-disc list-inside space-y-1 ml-2">
                        <li><strong>Info (Blue):</strong> General information and updates</li>
                        <li><strong>Success (Green):</strong> Positive confirmations and achievements</li>
                        <li><strong>Warning (Yellow):</strong> Important notices requiring attention</li>
                        <li><strong>Alert (Red):</strong> Urgent or critical notifications</li>
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>

                <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-lg p-3">
                  <p className="text-sm text-amber-800 dark:text-amber-200">
                    <strong>Note:</strong> Users must be logged in to view notifications in the app.
                  </p>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Navigation */}
          <section id="navigation">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">7</span>
                  <Navigation className="w-5 h-5" />
                  Managing Navigation
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">Configure the bottom navigation bar that appears in the mobile app.</p>
                
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="items">
                    <AccordionTrigger>Adding Navigation Items</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground space-y-2">
                      <ol className="list-decimal list-inside space-y-1 ml-2">
                        <li>Click "Add Navigation Item"</li>
                        <li>Configure:
                          <ul className="list-disc list-inside ml-4 mt-1">
                            <li><strong>Label:</strong> Short text label (1 word ideal)</li>
                            <li><strong>Icon:</strong> Lucide icon name or custom image URL</li>
                            <li><strong>Destination:</strong> Internal path or webview URL</li>
                          </ul>
                        </li>
                        <li>Save the navigation item</li>
                      </ol>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="reorder">
                    <AccordionTrigger>Reordering Navigation</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground space-y-2">
                      <ul className="list-disc list-inside space-y-1 ml-2">
                        <li>Use the drag handle to reorder items</li>
                        <li>Order affects how items appear in the bottom nav</li>
                        <li>Preview the result using the mobile preview feature</li>
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="preview">
                    <AccordionTrigger>Mobile Preview</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground space-y-2">
                      <p>Use the mobile preview feature to see how navigation appears:</p>
                      <ul className="list-disc list-inside space-y-1 ml-2">
                        <li>Preview shows actual bottom navigation layout</li>
                        <li>Test icon visibility and label readability</li>
                        <li>Ensure good user experience before publishing</li>
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>

                <div className="bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-lg p-3">
                  <p className="text-sm text-green-800 dark:text-green-200">
                    <strong>Tip:</strong> Limit navigation items to 4-5 for optimal mobile usability.
                  </p>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Users */}
          <section id="users">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">8</span>
                  <Users className="w-5 h-5" />
                  User Management
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">Manage admin users and their access levels. (Super Admin only)</p>
                
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="roles">
                    <AccordionTrigger>User Roles</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground space-y-2">
                      <ul className="list-disc list-inside space-y-1 ml-2">
                        <li><strong>Super Admin:</strong> Full access to all CMS features including user management</li>
                        <li><strong>Content Manager:</strong> Can manage banners, features, news, notifications, and navigation</li>
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="manage">
                    <AccordionTrigger>Managing Users</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground space-y-2">
                      <ul className="list-disc list-inside space-y-1 ml-2">
                        <li>View all admin users in the Users page</li>
                        <li>Add new users with email and role assignment</li>
                        <li>Edit user roles as needed</li>
                        <li>Remove user access when necessary</li>
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>
          </section>

          {/* Best Practices */}
          <section id="best-practices">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">9</span>
                  Best Practices
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4">
                  <div className="p-4 bg-muted rounded-lg">
                    <h4 className="font-medium mb-2">🖼️ Image Guidelines</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Banner images: 1920×1080px (16:9 ratio)</li>
                      <li>• News cover images: 1200×800px (3:2 ratio)</li>
                      <li>• Feature icons: 48×48px or 64×64px (square)</li>
                      <li>• Use compressed images for faster loading</li>
                    </ul>
                  </div>
                  <div className="p-4 bg-muted rounded-lg">
                    <h4 className="font-medium mb-2">📝 Content Tips</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Keep titles concise and descriptive</li>
                      <li>• Use action-oriented language in CTAs</li>
                      <li>• Test all links before publishing</li>
                      <li>• Preview content on mobile before going live</li>
                    </ul>
                  </div>
                  <div className="p-4 bg-muted rounded-lg">
                    <h4 className="font-medium mb-2">⚡ Performance Tips</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Limit active banners to 5-7 for smooth carousel</li>
                      <li>• Keep feature grid to 8 items maximum on home</li>
                      <li>• Archive old notifications periodically</li>
                      <li>• Use draft status for work-in-progress content</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>
        </div>

        {/* Footer Navigation */}
        <div className="mt-8 flex justify-between">
          <Link to="/docs">
            <Button variant="outline">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Docs
            </Button>
          </Link>
          <Link to="/docs/app">
            <Button>
              Mobile App Guide
              <ArrowLeft className="w-4 h-4 ml-2 rotate-180" />
            </Button>
          </Link>
        </div>
      </main>
    </div>
  );
};

export default CMSUserGuide;
