// Mock Data for Superapp Shell v1.0
// This data simulates what would come from the CMS/API

export interface Banner {
  id: string;
  title: string;
  subtitle?: string;
  imageUrl: string;
  linkType: "internal" | "webview" | "external";
  linkTarget: string;
  isActive: boolean;
  order: number;
}

export interface Feature {
  id: string;
  label: string;
  icon: string;
  iconType: "lucide" | "image";
  iconColor: string;
  iconShape: "circle" | "square";
  description?: string;
  openType: "placeholder" | "webview";
  target: string;
  isActive: boolean;
  order: number;
}

export interface NewsItem {
  id: string;
  title: string;
  summary: string;
  content: string;
  coverImage?: string;
  publishDate: string;
  status: "draft" | "published";
}

export interface NavItem {
  id: string;
  label: string;
  icon: string;
  iconType: "lucide" | "image";
  order: number;
  destinationType: "internal" | "webview";
  destinationTarget: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: string;
}
// Banner imports
import bannerWelcome from "@/assets/banners/banner-welcome.jpg";
import bannerFeatures from "@/assets/banners/banner-features.jpg";
import bannerGuidelines from "@/assets/banners/banner-guidelines.jpg";

// Sample Banners
export const mockBanners: Banner[] = [
  {
    id: "banner-1",
    title: "Welcome to Your Organization",
    subtitle: "Stay connected with the latest updates",
    imageUrl: bannerWelcome,
    linkType: "internal",
    linkTarget: "/news/welcome",
    isActive: true,
    order: 1,
  },
  {
    id: "banner-2",
    title: "New Features Available",
    subtitle: "Explore what's new this month",
    imageUrl: bannerFeatures,
    linkType: "internal",
    linkTarget: "/news/features",
    isActive: true,
    order: 2,
  },
  {
    id: "banner-3",
    title: "Important Announcement",
    subtitle: "Read the latest guidelines",
    imageUrl: bannerGuidelines,
    linkType: "internal",
    linkTarget: "/news/announcement",
    isActive: true,
    order: 3,
  },
];

// Sample Features
export const mockFeatures: Feature[] = [
  {
    id: "feature-1",
    label: "Directory",
    icon: "Users",
    iconType: "lucide",
    iconColor: "#8B5CF6",
    iconShape: "circle",
    description: "Browse member directory",
    openType: "placeholder",
    target: "directory",
    isActive: true,
    order: 1,
  },
  {
    id: "feature-2",
    label: "Documents",
    icon: "FileText",
    iconType: "lucide",
    iconColor: "#3B82F6",
    iconShape: "circle",
    description: "Access shared files",
    openType: "placeholder",
    target: "documents",
    isActive: true,
    order: 2,
  },
  {
    id: "feature-3",
    label: "Calendar",
    icon: "Calendar",
    iconType: "lucide",
    iconColor: "#10B981",
    iconShape: "circle",
    description: "View upcoming events",
    openType: "placeholder",
    target: "calendar",
    isActive: true,
    order: 3,
  },
  {
    id: "feature-4",
    label: "Messages",
    icon: "MessageSquare",
    iconType: "lucide",
    iconColor: "#F59E0B",
    iconShape: "circle",
    description: "Internal messaging",
    openType: "placeholder",
    target: "messages",
    isActive: true,
    order: 4,
  },
  {
    id: "feature-5",
    label: "Resources",
    icon: "BookOpen",
    iconType: "lucide",
    iconColor: "#EC4899",
    iconShape: "circle",
    description: "Learning materials",
    openType: "webview",
    target: "https://example.com/resources",
    isActive: true,
    order: 5,
  },
  {
    id: "feature-6",
    label: "Support",
    icon: "HelpCircle",
    iconType: "lucide",
    iconColor: "#6366F1",
    iconShape: "circle",
    description: "Get help",
    openType: "placeholder",
    target: "support",
    isActive: true,
    order: 6,
  },
  {
    id: "feature-7",
    label: "Payments",
    icon: "CreditCard",
    iconType: "lucide",
    iconColor: "#14B8A6",
    iconShape: "circle",
    description: "Make payments",
    openType: "placeholder",
    target: "payments",
    isActive: true,
    order: 7,
  },
  {
    id: "feature-8",
    label: "Store",
    icon: "ShoppingBag",
    iconType: "lucide",
    iconColor: "#F97316",
    iconShape: "circle",
    description: "Browse store",
    openType: "placeholder",
    target: "store",
    isActive: true,
    order: 8,
  },
  {
    id: "feature-9",
    label: "Maps",
    icon: "Map",
    iconType: "lucide",
    iconColor: "#EF4444",
    iconShape: "square",
    description: "Find locations",
    openType: "placeholder",
    target: "maps",
    isActive: true,
    order: 9,
  },
  {
    id: "feature-10",
    label: "Settings",
    icon: "Settings",
    iconType: "lucide",
    iconColor: "#64748B",
    iconShape: "square",
    description: "App settings",
    openType: "placeholder",
    target: "settings",
    isActive: true,
    order: 10,
  },
];

// News thumbnail imports
import newsWelcome from "@/assets/news/news-welcome.jpg";
import newsFeatures from "@/assets/news/news-features.jpg";
import newsGuidelines from "@/assets/news/news-guidelines.jpg";

// Sample News
export const mockNews: NewsItem[] = [
  {
    id: "news-1",
    title: "Welcome to the Platform",
    summary: "Get started with our comprehensive guide to all features and services available to you.",
    content: `
# Welcome to the Platform

We're excited to have you here! This platform is designed to help you stay connected and productive.

## Getting Started

1. **Explore Features** - Check out all available services in the home screen
2. **Update Your Profile** - Add your information and preferences
3. **Stay Updated** - Enable notifications to never miss important updates

## Need Help?

Visit our Support section or reach out to the admin team.
    `,
    coverImage: newsWelcome,
    publishDate: "2026-01-01",
    status: "published",
  },
  {
    id: "news-2",
    title: "New Features This Month",
    summary: "Discover the latest improvements and additions to enhance your experience.",
    content: `
# New Features This Month

We've been working hard to improve your experience. Here's what's new:

## Enhanced Directory
- Better search functionality
- Profile cards with quick actions

## Improved Documents
- Folder organization
- Quick preview support

## Performance Updates
- Faster loading times
- Improved offline support
    `,
    coverImage: newsFeatures,
    publishDate: "2025-12-28",
    status: "published",
  },
  {
    id: "news-3",
    title: "Important Guidelines Update",
    summary: "Please review the updated community guidelines and best practices.",
    content: `
# Important Guidelines Update

We've updated our community guidelines to ensure a better experience for everyone.

## Key Changes

- Updated communication policies
- New resource sharing guidelines
- Enhanced privacy protections

Please take a moment to review these changes.
    `,
    coverImage: newsGuidelines,
    publishDate: "2025-12-25",
    status: "published",
  },
];

// Sample Navigation Items
export const mockNavItems: NavItem[] = [
  {
    id: "nav-1",
    label: "Home",
    icon: "Home",
    iconType: "lucide",
    order: 1,
    destinationType: "internal",
    destinationTarget: "/home",
  },
  {
    id: "nav-2",
    label: "Services",
    icon: "Grid3X3",
    iconType: "lucide",
    order: 2,
    destinationType: "internal",
    destinationTarget: "/services",
  },
  {
    id: "nav-3",
    label: "News",
    icon: "Newspaper",
    iconType: "lucide",
    order: 3,
    destinationType: "internal",
    destinationTarget: "/news",
  },
  {
    id: "nav-4",
    label: "Profile",
    icon: "User",
    iconType: "lucide",
    order: 4,
    destinationType: "internal",
    destinationTarget: "/profile",
  },
];

// Sample User
export const mockUser: User = {
  id: "user-1",
  name: "Alex Johnson",
  email: "alex.johnson@organization.com",
  avatar: undefined,
  role: "Member",
};

// Admin-specific mock data
export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: string;
}

export const mockAdminUser: AdminUser = {
  id: "admin-1",
  name: "Admin User",
  email: "admin@superapp.com",
  role: "Super Admin",
};

// Statistics for admin dashboard
export const mockStats = {
  totalBanners: mockBanners.length,
  activeBanners: mockBanners.filter((b) => b.isActive).length,
  totalFeatures: mockFeatures.length,
  activeFeatures: mockFeatures.filter((f) => f.isActive).length,
  totalNews: mockNews.length,
  publishedNews: mockNews.filter((n) => n.status === "published").length,
  totalUsers: 156,
  activeUsers: 89,
};

// Notification interface and mock data
export interface Notification {
  id: string;
  title: string;
  message: string;
  type: "info" | "warning" | "success" | "alert";
  isRead: boolean;
  createdAt: string;
  linkType?: "internal" | "webview" | "external";
  linkTarget?: string;
}

export const mockNotifications: Notification[] = [
  {
    id: "notif-1",
    title: "Welcome!",
    message: "Thank you for joining our platform. Explore the features available to you.",
    type: "success",
    isRead: false,
    createdAt: "2026-01-01T10:00:00Z",
    linkType: "internal",
    linkTarget: "/home",
  },
  {
    id: "notif-2",
    title: "New Feature Available",
    message: "Check out the new Document Center for easy access to shared files.",
    type: "info",
    isRead: false,
    createdAt: "2025-12-30T14:30:00Z",
    linkType: "internal",
    linkTarget: "/feature/documents",
  },
  {
    id: "notif-3",
    title: "Maintenance Scheduled",
    message: "System maintenance is scheduled for January 5th, 2-4 AM UTC.",
    type: "warning",
    isRead: true,
    createdAt: "2025-12-28T09:00:00Z",
  },
  {
    id: "notif-4",
    title: "Profile Update Required",
    message: "Please update your profile information to continue using all features.",
    type: "alert",
    isRead: false,
    createdAt: "2025-12-27T16:45:00Z",
    linkType: "internal",
    linkTarget: "/profile",
  },
];

// Menu items for mobile drawer
export interface MenuItem {
  id: string;
  label: string;
  icon: string;
  type: "link" | "divider" | "action";
  target?: string;
  order: number;
}

export const mockMenuItems: MenuItem[] = [
  { id: "menu-1", label: "Home", icon: "Home", type: "link", target: "/home", order: 1 },
  { id: "menu-2", label: "My Profile", icon: "User", type: "link", target: "/profile", order: 2 },
  { id: "menu-3", label: "Notifications", icon: "Bell", type: "link", target: "/notifications", order: 3 },
  { id: "menu-4", label: "Services", icon: "Grid3X3", type: "link", target: "/services", order: 4 },
  { id: "menu-5", label: "News & Updates", icon: "Newspaper", type: "link", target: "/news", order: 5 },
  { id: "menu-6", label: "Settings", icon: "Settings", type: "link", target: "/profile/settings", order: 6 },
  { id: "menu-7", label: "Help & Support", icon: "HelpCircle", type: "link", target: "/feature/support", order: 7 },
];
