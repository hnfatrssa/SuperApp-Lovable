import { useNavigate } from 'react-router-dom';
import { 
  Users, FileText, Calendar, MessageSquare, BookOpen, 
  HelpCircle, Briefcase, Send, Home, Heart, Settings,
  Bell, Map, CreditCard, ShoppingBag, Clipboard, Star,
  Zap, Globe, Lock, Mail, Phone, Camera, Music, Video,
  Folder, Download, Upload, Share2, Link, MoreHorizontal,
  type LucideIcon 
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useCMS } from '@/contexts/CMSContext';
import type { Feature } from '@/lib/mock-data';
import { useState } from 'react';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';

const iconMap: Record<string, LucideIcon> = {
  Users, FileText, Calendar, MessageSquare, BookOpen,
  HelpCircle, Briefcase, Send, Home, Heart, Settings,
  Bell, Map, CreditCard, ShoppingBag, Clipboard, Star,
  Zap, Globe, Lock, Mail, Phone, Camera, Music, Video,
  Folder, Download, Upload, Share2, Link,
};

interface FeatureGridProps {
  title?: string;
  showAll?: boolean;
}

export function FeatureGrid({ 
  title = "Quick Access",
  showAll = false
}: FeatureGridProps) {
  const navigate = useNavigate();
  const { features } = useCMS();
  const [moreSheetOpen, setMoreSheetOpen] = useState(false);

  const activeFeatures = features.filter(f => f.isActive).sort((a, b) => a.order - b.order);
  const showMore = !showAll && activeFeatures.length > 8;
  const visibleFeatures = showAll ? activeFeatures : (showMore ? activeFeatures.slice(0, 7) : activeFeatures.slice(0, 8));
  const moreFeatures = showMore ? activeFeatures.slice(7) : [];

  const handleFeatureClick = (feature: Feature) => {
    if (feature.openType === 'webview') {
      navigate(`/webview?url=${encodeURIComponent(feature.target)}&title=${encodeURIComponent(feature.label)}`);
    } else {
      navigate(`/feature/${feature.target}?title=${encodeURIComponent(feature.label)}`);
    }
  };

  if (activeFeatures.length === 0) {
    return null;
  }

  const getShapeClassName = (shape: Feature['iconShape']) => {
    switch (shape) {
      case 'square': return 'rounded-lg';
      default: return 'rounded-full';
    }
  };

  const FeatureCard = ({ feature }: { feature: Feature }) => {
    const IconComponent = iconMap[feature.icon] || HelpCircle;
    const isImageIcon = feature.iconType === 'image' && feature.icon?.startsWith('data:');
    const iconColor = feature.iconColor || '#8B5CF6';
    const iconShape = feature.iconShape || 'circle';
    
    return (
      <button
        onClick={() => handleFeatureClick(feature)}
        className={cn(
          'flex flex-col items-center p-4 rounded-2xl',
          'bg-card shadow-card hover:shadow-elevated',
          'transition-all duration-200 touch-feedback'
        )}
      >
        <div 
          className={cn(
            'w-12 h-12 flex items-center justify-center mb-2 overflow-hidden',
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
            <IconComponent className="w-6 h-6" style={{ color: iconColor }} />
          )}
        </div>
        <span className="text-xs font-medium text-foreground text-center leading-tight">
          {feature.label}
        </span>
      </button>
    );
  };

  const MoreButton = () => (
    <button
      onClick={() => setMoreSheetOpen(true)}
      className={cn(
        'flex flex-col items-center p-4 rounded-2xl',
        'bg-card shadow-card hover:shadow-elevated',
        'transition-all duration-200 touch-feedback'
      )}
    >
      <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-2 bg-muted">
        <MoreHorizontal className="w-6 h-6 text-muted-foreground" />
      </div>
      <span className="text-xs font-medium text-foreground text-center leading-tight">
        More
      </span>
    </button>
  );

  return (
    <>
      <section className="px-4">
        {title && <h2 className="text-base font-semibold text-foreground mb-3">{title}</h2>}
        
        <div className="grid grid-cols-4 gap-3">
          {visibleFeatures.map((feature) => (
            <FeatureCard key={feature.id} feature={feature} />
          ))}
          {showMore && <MoreButton />}
        </div>
      </section>

      <Sheet open={moreSheetOpen} onOpenChange={setMoreSheetOpen}>
        <SheetContent 
          side="bottom" 
          className="h-auto max-h-[60vh] rounded-t-2xl max-w-md !left-1/2 !-translate-x-1/2 !right-auto"
        >
          <SheetHeader>
            <SheetTitle>All Features</SheetTitle>
          </SheetHeader>
          <div className="grid grid-cols-4 gap-3 mt-4 overflow-y-auto pb-4">
            {moreFeatures.map((feature) => (
              <FeatureCard key={feature.id} feature={feature} />
            ))}
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
