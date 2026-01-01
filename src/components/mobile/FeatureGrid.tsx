import { useNavigate } from 'react-router-dom';
import { 
  Users, 
  FileText, 
  Calendar, 
  MessageSquare, 
  BookOpen, 
  HelpCircle,
  Briefcase,
  Send,
  Home,
  Heart,
  type LucideIcon 
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { mockFeatures, type Feature } from '@/lib/mock-data';

const iconMap: Record<string, LucideIcon> = {
  Users,
  FileText,
  Calendar,
  MessageSquare,
  BookOpen,
  HelpCircle,
  Briefcase,
  Send,
  Home,
  Heart,
};

// Placeholder images for feature cards
const featureImages: Record<string, string> = {
  'directory': 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=200&h=200&fit=crop',
  'documents': 'https://images.unsplash.com/photo-1568667256549-094345857637?w=200&h=200&fit=crop',
  'events': 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=200&h=200&fit=crop',
  'messages': 'https://images.unsplash.com/photo-1577563908411-5077b6dc7624?w=200&h=200&fit=crop',
  'resources': 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=200&h=200&fit=crop',
  'support': 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=200&h=200&fit=crop',
};

interface FeatureGridProps {
  features?: Feature[];
  title?: string;
}

export function FeatureGrid({ 
  features = mockFeatures, 
  title = "Quick Access" 
}: FeatureGridProps) {
  const navigate = useNavigate();

  const activeFeatures = features.filter(f => f.isActive).sort((a, b) => a.order - b.order);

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

  // Split features into rows for varied layout
  const topRow = activeFeatures.slice(0, 3);
  const middleRow = activeFeatures.slice(3, 5);
  const bottomRow = activeFeatures.slice(5, 8);

  const FeatureCard = ({ feature, size = 'normal' }: { feature: Feature; size?: 'normal' | 'wide' }) => {
    const IconComponent = iconMap[feature.icon] || HelpCircle;
    const imageUrl = featureImages[feature.target];
    
    return (
      <button
        onClick={() => handleFeatureClick(feature)}
        className={cn(
          'relative flex flex-col rounded-2xl bg-card overflow-hidden',
          'shadow-card hover:shadow-elevated transition-all duration-200',
          'touch-feedback group',
          size === 'wide' ? 'col-span-2' : ''
        )}
      >
        {imageUrl ? (
          <div className="aspect-square w-full overflow-hidden bg-muted">
            <img 
              src={imageUrl} 
              alt={feature.label}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>
        ) : (
          <div className="aspect-square w-full flex items-center justify-center bg-gradient-to-br from-secondary to-muted">
            <IconComponent className="w-10 h-10 text-primary" />
          </div>
        )}
        <div className="p-3 text-left">
          <span className="text-sm font-medium text-foreground block">{feature.label}</span>
          {feature.description && (
            <span className="text-xs text-muted-foreground mt-0.5 block truncate">{feature.description}</span>
          )}
        </div>
      </button>
    );
  };

  return (
    <section className="px-4">
      {title && <h2 className="text-base font-semibold text-foreground mb-3">{title}</h2>}
      
      {/* Top row - 3 equal cards */}
      <div className="grid grid-cols-3 gap-3 mb-3">
        {topRow.map((feature) => (
          <FeatureCard key={feature.id} feature={feature} />
        ))}
      </div>

      {/* Middle row - 2 cards (one can be wide) */}
      {middleRow.length > 0 && (
        <div className="grid grid-cols-2 gap-3 mb-3">
          {middleRow.map((feature) => (
            <FeatureCard key={feature.id} feature={feature} />
          ))}
        </div>
      )}

      {/* Bottom row - up to 3 cards */}
      {bottomRow.length > 0 && (
        <div className="grid grid-cols-3 gap-3">
          {bottomRow.map((feature) => (
            <FeatureCard key={feature.id} feature={feature} />
          ))}
        </div>
      )}
    </section>
  );
}
