import { useState } from 'react';
import { 
  Plus, Pencil, Trash2, Eye, EyeOff,
  Users, FileText, Calendar, MessageSquare, BookOpen, 
  HelpCircle, Briefcase, Send, Home, Heart, Settings,
  Bell, Map, CreditCard, ShoppingBag, Clipboard,
  type LucideIcon
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCMS } from '@/contexts/CMSContext';
import type { Feature } from '@/lib/mock-data';
import { cn } from '@/lib/utils';
import { FeatureDialog } from '@/components/admin/FeatureDialog';
import { QuickGuide } from '@/components/admin/QuickGuide';

const iconMap: Record<string, LucideIcon> = {
  Users, FileText, Calendar, MessageSquare, BookOpen, 
  HelpCircle, Briefcase, Send, Home, Heart, Settings,
  Bell, Map, CreditCard, ShoppingBag, Clipboard,
};

const featureTips = [
  {
    title: "Choose icons or upload images",
    description: "Select from 30+ Lucide icons or upload custom icon images for your features."
  },
  {
    title: "Open types",
    description: "Placeholder shows a coming soon page, Webview opens external URLs inside the app."
  },
  {
    title: "Order matters",
    description: "Features are displayed in order on the mobile app home screen (max 8 visible)."
  },
];

export default function FeaturesPage() {
  const { features, updateFeature, deleteFeature: removeFeature, addFeature } = useCMS();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingFeature, setEditingFeature] = useState<Feature | null>(null);

  const toggleActive = (id: string) => {
    const feature = features.find(f => f.id === id);
    if (feature) {
      updateFeature(id, { isActive: !feature.isActive });
    }
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this feature?')) {
      removeFeature(id);
    }
  };

  const handleCreate = () => {
    setEditingFeature(null);
    setDialogOpen(true);
  };

  const handleEdit = (feature: Feature) => {
    setEditingFeature(feature);
    setDialogOpen(true);
  };

  const handleSave = (featureData: Omit<Feature, 'id'> & { id?: string }) => {
    if (featureData.id) {
      updateFeature(featureData.id, featureData);
    } else {
      addFeature(featureData as Omit<Feature, 'id'>);
    }
  };

  const renderIcon = (feature: Feature) => {
    if (feature.iconType === 'image' && feature.icon?.startsWith('data:')) {
      return (
        <img src={feature.icon} alt={feature.label} className="w-full h-full object-cover" />
      );
    }
    
    const IconComponent = iconMap[feature.icon];
    if (IconComponent) {
      return <IconComponent className="w-6 h-6" />;
    }
    
    return <span className="text-lg font-medium">{feature.icon.slice(0, 2)}</span>;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Features</h1>
          <p className="text-muted-foreground mt-1">
            Manage quick access features on the home screen
          </p>
        </div>
        <Button className="gap-2" onClick={handleCreate}>
          <Plus className="w-4 h-4" />
          Add Feature
        </Button>
      </div>

      {/* Quick Guide */}
      <QuickGuide title="Features Guide" tips={featureTips} />

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {[...features].sort((a, b) => a.order - b.order).map((feature) => (
          <div
            key={feature.id}
            className={cn(
              'bg-card rounded-xl border border-border p-5',
              'hover:shadow-md transition-shadow'
            )}
          >
            <div className="flex items-start justify-between mb-3">
              <div className={cn(
                'w-12 h-12 rounded-xl flex items-center justify-center overflow-hidden',
                feature.iconType !== 'image' && 'bg-primary/10 text-primary'
              )}>
                {renderIcon(feature)}
              </div>
              
              <div className="flex items-center gap-1">
                <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleEdit(feature)}>
                  <Pencil className="w-4 h-4" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="h-8 w-8 text-destructive hover:text-destructive"
                  onClick={() => handleDelete(feature.id)}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <h3 className="font-semibold text-foreground mb-1">{feature.label}</h3>
            {feature.description && (
              <p className="text-sm text-muted-foreground mb-3">{feature.description}</p>
            )}

            <div className="flex items-center justify-between pt-3 border-t border-border">
              <span className={cn(
                'inline-flex items-center px-2 py-1 rounded-md text-xs font-medium',
                feature.openType === 'placeholder' && 'bg-blue-500/10 text-blue-600',
                feature.openType === 'webview' && 'bg-purple-500/10 text-purple-600',
              )}>
                {feature.openType}
              </span>

              <button
                onClick={() => toggleActive(feature.id)}
                className={cn(
                  'inline-flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-medium transition-colors',
                  feature.isActive 
                    ? 'bg-green-500/10 text-green-600' 
                    : 'bg-muted text-muted-foreground'
                )}
              >
                {feature.isActive ? (
                  <>
                    <Eye className="w-3 h-3" />
                    Active
                  </>
                ) : (
                  <>
                    <EyeOff className="w-3 h-3" />
                    Hidden
                  </>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>

      {features.length === 0 && (
        <div className="bg-card rounded-xl border border-border p-12 text-center">
          <p className="text-muted-foreground">No features yet. Create your first feature.</p>
        </div>
      )}

      <FeatureDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        feature={editingFeature}
        onSave={handleSave}
      />
    </div>
  );
}
