import { 
  LayoutDashboard, 
  Image, 
  Grid3X3, 
  Newspaper, 
  Navigation,
  TrendingUp,
  Users,
  Eye
} from 'lucide-react';
import { mockStats } from '@/lib/mock-data';
import { cn } from '@/lib/utils';

const statsCards = [
  { 
    label: 'Active Banners', 
    value: mockStats.activeBanners, 
    total: mockStats.totalBanners,
    icon: Image,
    color: 'text-blue-500',
    bg: 'bg-blue-500/10'
  },
  { 
    label: 'Active Features', 
    value: mockStats.activeFeatures, 
    total: mockStats.totalFeatures,
    icon: Grid3X3,
    color: 'text-purple-500',
    bg: 'bg-purple-500/10'
  },
  { 
    label: 'Published News', 
    value: mockStats.publishedNews, 
    total: mockStats.totalNews,
    icon: Newspaper,
    color: 'text-green-500',
    bg: 'bg-green-500/10'
  },
  { 
    label: 'Active Users', 
    value: mockStats.activeUsers, 
    total: mockStats.totalUsers,
    icon: Users,
    color: 'text-orange-500',
    bg: 'bg-orange-500/10'
  },
];

const quickActions = [
  { label: 'Add Banner', icon: Image, path: '/admin/banners/new' },
  { label: 'Add Feature', icon: Grid3X3, path: '/admin/features/new' },
  { label: 'Create Post', icon: Newspaper, path: '/admin/news/new' },
  { label: 'Edit Navigation', icon: Navigation, path: '/admin/navigation' },
];

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground mt-1">
          Overview of your app content and settings
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statsCards.map((stat) => (
          <div
            key={stat.label}
            className="bg-card rounded-xl p-5 shadow-card border border-border"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="text-2xl font-bold text-foreground mt-1">
                  {stat.value}
                  <span className="text-sm font-normal text-muted-foreground">
                    /{stat.total}
                  </span>
                </p>
              </div>
              <div className={cn('w-10 h-10 rounded-lg flex items-center justify-center', stat.bg)}>
                <stat.icon className={cn('w-5 h-5', stat.color)} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-card rounded-xl p-6 shadow-card border border-border">
        <h2 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {quickActions.map((action) => (
            <button
              key={action.label}
              className={cn(
                'flex flex-col items-center justify-center p-4 rounded-lg',
                'bg-muted/50 hover:bg-muted transition-colors',
                'text-foreground'
              )}
            >
              <action.icon className="w-5 h-5 mb-2 text-primary" />
              <span className="text-sm font-medium">{action.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Activity Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="bg-card rounded-xl p-6 shadow-card border border-border">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-primary" />
            <h2 className="text-lg font-semibold text-foreground">Recent Activity</h2>
          </div>
          <div className="space-y-3">
            {[
              { action: 'Banner updated', time: '2 hours ago' },
              { action: 'New article published', time: '5 hours ago' },
              { action: 'Feature enabled', time: '1 day ago' },
              { action: 'Navigation updated', time: '2 days ago' },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                <span className="text-sm text-foreground">{item.action}</span>
                <span className="text-xs text-muted-foreground">{item.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* App Preview */}
        <div className="bg-card rounded-xl p-6 shadow-card border border-border">
          <div className="flex items-center gap-2 mb-4">
            <Eye className="w-5 h-5 text-primary" />
            <h2 className="text-lg font-semibold text-foreground">App Preview</h2>
          </div>
          <div className="bg-muted rounded-lg p-4 text-center">
            <div className="w-32 h-56 mx-auto bg-background rounded-2xl shadow-lg border-4 border-foreground/10 flex items-center justify-center">
              <div className="text-xs text-muted-foreground">
                Mobile Preview
              </div>
            </div>
            <a 
              href="/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-block mt-4 text-sm text-primary font-medium hover:underline"
            >
              Open Mobile App →
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
