import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, Search, X, Users, FileText, Calendar, MessageSquare, BookOpen, 
  HelpCircle, Briefcase, Send, Home, Heart, Settings,
  Bell, Map, CreditCard, ShoppingBag, Clipboard, Star,
  Zap, Globe, Lock, Mail, Phone, Camera, Music, Video,
  Folder, Download, Upload, Share2, Link,
  type LucideIcon 
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useCMS } from '@/contexts/CMSContext';
import { mockNews, type Feature, type NewsItem } from '@/lib/mock-data';

const iconMap: Record<string, LucideIcon> = {
  Users, FileText, Calendar, MessageSquare, BookOpen,
  HelpCircle, Briefcase, Send, Home, Heart, Settings,
  Bell, Map, CreditCard, ShoppingBag, Clipboard, Star,
  Zap, Globe, Lock, Mail, Phone, Camera, Music, Video,
  Folder, Download, Upload, Share2, Link,
};

const getShapeClassName = (shape: Feature['iconShape']) => {
  switch (shape) {
    case 'square': return 'rounded-lg';
    default: return 'rounded-full';
  }
};

export default function SearchPage() {
  const navigate = useNavigate();
  const { features } = useCMS();
  const [query, setQuery] = useState('');

  const filteredFeatures = query.length > 0 
    ? features.filter(f => 
        f.isActive && (
          f.label.toLowerCase().includes(query.toLowerCase()) ||
          f.description?.toLowerCase().includes(query.toLowerCase())
        )
      )
    : [];

  const filteredNews = query.length > 0
    ? mockNews.filter(n =>
        n.title.toLowerCase().includes(query.toLowerCase()) ||
        n.summary.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  const handleFeatureClick = (feature: Feature) => {
    if (feature.openType === 'webview') {
      navigate(`/webview?url=${encodeURIComponent(feature.target)}&title=${encodeURIComponent(feature.label)}`);
    } else {
      navigate(`/feature/${feature.target}?title=${encodeURIComponent(feature.label)}`);
    }
  };

  const handleNewsClick = (news: NewsItem) => {
    navigate(`/news/${news.id}`);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background border-b border-border">
        <div className="flex items-center gap-3 p-4">
          <button
            onClick={() => navigate(-1)}
            className="p-2 -ml-2 rounded-lg hover:bg-muted transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search features, news..."
              autoFocus
              className={cn(
                'w-full h-10 pl-10 pr-10 rounded-xl',
                'bg-muted border-0',
                'text-foreground placeholder:text-muted-foreground',
                'focus:outline-none focus:ring-2 focus:ring-primary'
              )}
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-background"
              >
                <X className="w-4 h-4 text-muted-foreground" />
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Results */}
      <div className="p-4 space-y-6">
        {query.length === 0 ? (
          <div className="text-center py-12">
            <Search className="w-12 h-12 text-muted-foreground/50 mx-auto mb-3" />
            <p className="text-muted-foreground">Start typing to search</p>
          </div>
        ) : (
          <>
            {/* Features Results */}
            {filteredFeatures.length > 0 && (
              <section>
                <h2 className="text-sm font-semibold text-muted-foreground mb-3">Features</h2>
                <div className="space-y-2">
                  {filteredFeatures.map((feature) => {
                    const IconComponent = iconMap[feature.icon] || HelpCircle;
                    const isImageIcon = feature.iconType === 'image' && feature.icon?.startsWith('data:');
                    const iconColor = feature.iconColor || '#8B5CF6';
                    const iconShape = feature.iconShape || 'circle';
                    
                    return (
                      <button
                        key={feature.id}
                        onClick={() => handleFeatureClick(feature)}
                        className={cn(
                          'w-full flex items-center gap-3 p-3 rounded-xl',
                          'bg-card hover:bg-muted transition-colors text-left'
                        )}
                      >
                        <div 
                          className={cn(
                            'w-10 h-10 flex items-center justify-center overflow-hidden',
                            getShapeClassName(iconShape)
                          )}
                          style={{ 
                            backgroundColor: isImageIcon ? undefined : `${iconColor}20`
                          }}
                        >
                          {isImageIcon ? (
                            <img 
                              src={feature.icon} 
                              alt={feature.label} 
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <IconComponent className="w-5 h-5" style={{ color: iconColor }} />
                          )}
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{feature.label}</p>
                          {feature.description && (
                            <p className="text-sm text-muted-foreground">{feature.description}</p>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>
            )}

            {/* News Results */}
            {filteredNews.length > 0 && (
              <section>
                <h2 className="text-sm font-semibold text-muted-foreground mb-3">News</h2>
                <div className="space-y-2">
                  {filteredNews.map((news) => (
                    <button
                      key={news.id}
                      onClick={() => handleNewsClick(news)}
                      className={cn(
                        'w-full flex items-start gap-3 p-3 rounded-xl',
                        'bg-card hover:bg-muted transition-colors text-left'
                      )}
                    >
                      <div className="flex-1">
                        <p className="font-medium text-foreground">{news.title}</p>
                        <p className="text-sm text-muted-foreground line-clamp-2">{news.summary}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </section>
            )}

            {/* No Results */}
            {filteredFeatures.length === 0 && filteredNews.length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No results found for "{query}"</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
