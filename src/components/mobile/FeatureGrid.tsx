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
import { useCMS } from '@/contexts/CMSContext';
import type { Feature } from '@/lib/mock-data';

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

// Color palette for feature cards
const featureColors = [
  'from-violet-500 to-purple-600',
  'from-blue-500 to-cyan-500',
  'from-emerald-500 to-teal-500',
  'from-orange-500 to-amber-500',
  'from-pink-500 to-rose-500',
  'from-indigo-500 to-blue-500',
];

interface FeatureGridProps {
  title?: string;
}

export function FeatureGrid({ 
  title = "Quick Access" 
}: FeatureGridProps) {
  const navigate = useNavigate();
  const { features } = useCMS();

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

  const FeatureCard = ({ feature, index }: { feature: Feature; index: number }) => {
    const IconComponent = iconMap[feature.icon] || HelpCircle;
    const colorClass = featureColors[index % featureColors.length];
    const isImageIcon = feature.iconType === 'image' && feature.icon?.startsWith('data:');
    
    return (
      <button
        onClick={() => handleFeatureClick(feature)}
        className={cn(
          'flex flex-col items-center p-4 rounded-2xl',
          'bg-card shadow-card hover:shadow-elevated',
          'transition-all duration-200 touch-feedback'
        )}
      >
        <div className={cn(
          'w-12 h-12 rounded-xl flex items-center justify-center mb-2 overflow-hidden',
          !isImageIcon && 'bg-gradient-to-br',
          !isImageIcon && colorClass
        )}>
          {isImageIcon ? (
            <img 
              src={feature.icon} 
              alt={feature.label} 
              className="w-full h-full object-cover"
            />
          ) : (
            <IconComponent className="w-6 h-6 text-white" />
          )}
        </div>
        <span className="text-xs font-medium text-foreground text-center leading-tight">
          {feature.label}
        </span>
      </button>
    );
  };

  return (
    <section className="px-4">
      {title && <h2 className="text-base font-semibold text-foreground mb-3">{title}</h2>}
      
      <div className="grid grid-cols-4 gap-3">
        {activeFeatures.slice(0, 8).map((feature, index) => (
          <FeatureCard key={feature.id} feature={feature} index={index} />
        ))}
      </div>
    </section>
  );
}
