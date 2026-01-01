import { useNavigate } from 'react-router-dom';
import { 
  Users, 
  FileText, 
  Calendar, 
  MessageSquare, 
  BookOpen, 
  HelpCircle,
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

  return (
    <section className="px-4">
      <h2 className="text-base font-semibold text-foreground mb-3">{title}</h2>
      <div className="grid grid-cols-3 gap-3">
        {activeFeatures.map((feature) => {
          const IconComponent = iconMap[feature.icon] || HelpCircle;
          
          return (
            <button
              key={feature.id}
              onClick={() => handleFeatureClick(feature)}
              className={cn(
                'flex flex-col items-center p-4 rounded-xl bg-card',
                'shadow-card hover:shadow-elevated transition-all duration-200',
                'touch-feedback group'
              )}
            >
              <div className={cn(
                'w-11 h-11 rounded-xl flex items-center justify-center mb-2',
                'bg-primary/10 text-primary',
                'group-hover:bg-primary group-hover:text-primary-foreground',
                'transition-colors duration-200'
              )}>
                <IconComponent className="w-5 h-5" />
              </div>
              <span className="text-xs font-medium text-foreground text-center leading-tight">
                {feature.label}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
