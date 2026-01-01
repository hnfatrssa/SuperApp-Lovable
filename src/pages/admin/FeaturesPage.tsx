import { useState } from 'react';
import { 
  Plus, Pencil, Trash2, Eye, EyeOff, GripVertical,
  Users, FileText, Calendar, MessageSquare, BookOpen, 
  HelpCircle, Briefcase, Send, Home, Heart, Settings,
  Bell, Map, CreditCard, ShoppingBag, Clipboard, Star,
  Zap, Globe, Lock, Mail, Phone, Camera, Music, Video,
  Folder, Download, Upload, Share2, Link, MoreHorizontal,
  type LucideIcon
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCMS } from '@/contexts/CMSContext';
import type { Feature } from '@/lib/mock-data';
import { cn } from '@/lib/utils';
import { FeatureDialog } from '@/components/admin/FeatureDialog';
import { QuickGuide } from '@/components/admin/QuickGuide';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

const iconMap: Record<string, LucideIcon> = {
  Users, FileText, Calendar, MessageSquare, BookOpen, 
  HelpCircle, Briefcase, Send, Home, Heart, Settings,
  Bell, Map, CreditCard, ShoppingBag, Clipboard, Star,
  Zap, Globe, Lock, Mail, Phone, Camera, Music, Video,
  Folder, Download, Upload, Share2, Link,
};

const featureTips = [
  {
    title: "Drag to reorder",
    description: "Drag features using the grip handle to change their display order on the mobile app."
  },
  {
    title: "Maximum 8 visible",
    description: "Only the first 8 active features show on mobile. The 8th becomes 'More' if there are additional features."
  },
  {
    title: "Customize appearance",
    description: "Choose colors and shapes for each feature icon to match your brand."
  },
];

interface SortableFeatureCardProps {
  feature: Feature;
  index: number;
  activeCount: number;
  onEdit: (feature: Feature) => void;
  onDelete: (id: string) => void;
  onToggleActive: (id: string) => void;
}

function SortableFeatureCard({ 
  feature, 
  index, 
  activeCount,
  onEdit, 
  onDelete, 
  onToggleActive 
}: SortableFeatureCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: feature.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const getShapeClassName = (shape: Feature['iconShape']) => {
    switch (shape) {
      case 'circle': return 'rounded-full';
      case 'square': return 'rounded-md';
      default: return 'rounded-xl';
    }
  };

  const renderIcon = () => {
    if (feature.iconType === 'image' && feature.icon?.startsWith('data:')) {
      return (
        <img src={feature.icon} alt={feature.label} className="w-full h-full object-cover" />
      );
    }
    
    const IconComponent = iconMap[feature.icon];
    if (IconComponent) {
      return <IconComponent className="w-6 h-6" style={{ color: feature.iconColor }} />;
    }
    
    return <span className="text-lg font-medium">{feature.icon.slice(0, 2)}</span>;
  };

  // Determine visibility status
  const getVisibilityStatus = () => {
    if (!feature.isActive) return { label: 'Hidden', color: 'bg-muted text-muted-foreground' };
    if (index < 7) return { label: 'Visible', color: 'bg-green-500/10 text-green-600' };
    if (index === 7 && activeCount > 8) return { label: 'More', color: 'bg-orange-500/10 text-orange-600' };
    if (index === 7) return { label: 'Visible', color: 'bg-green-500/10 text-green-600' };
    return { label: 'In More', color: 'bg-blue-500/10 text-blue-600' };
  };

  const visibilityStatus = getVisibilityStatus();

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        'bg-card rounded-xl border border-border p-4',
        'hover:shadow-md transition-shadow',
        isDragging && 'opacity-50 shadow-lg'
      )}
    >
      <div className="flex items-start gap-3">
        {/* Drag Handle */}
        <button
          className="mt-1 p-1 text-muted-foreground hover:text-foreground cursor-grab active:cursor-grabbing"
          {...attributes}
          {...listeners}
        >
          <GripVertical className="w-4 h-4" />
        </button>

        {/* Icon Preview */}
        <div className={cn(
          'w-12 h-12 flex items-center justify-center overflow-hidden shrink-0',
          getShapeClassName(feature.iconShape)
        )}
        style={{ 
          backgroundColor: feature.iconType === 'image' ? undefined : `${feature.iconColor}20`
        }}
        >
          {renderIcon()}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-foreground truncate">{feature.label}</h3>
            <span className="text-xs font-medium text-muted-foreground bg-muted px-1.5 py-0.5 rounded">
              #{index + 1}
            </span>
          </div>
          {feature.description && (
            <p className="text-sm text-muted-foreground truncate">{feature.description}</p>
          )}
          <div className="flex items-center gap-2 mt-2">
            <span className={cn(
              'inline-flex items-center px-2 py-0.5 rounded text-xs font-medium',
              feature.openType === 'placeholder' && 'bg-blue-500/10 text-blue-600',
              feature.openType === 'webview' && 'bg-purple-500/10 text-purple-600',
            )}>
              {feature.openType}
            </span>
            <span className={cn(
              'inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium',
              visibilityStatus.color
            )}>
              {visibilityStatus.label === 'More' && <MoreHorizontal className="w-3 h-3" />}
              {visibilityStatus.label}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1 shrink-0">
          <button
            onClick={() => onToggleActive(feature.id)}
            className={cn(
              'p-2 rounded-md transition-colors',
              feature.isActive 
                ? 'text-green-600 hover:bg-green-500/10' 
                : 'text-muted-foreground hover:bg-muted'
            )}
          >
            {feature.isActive ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
          </button>
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => onEdit(feature)}>
            <Pencil className="w-4 h-4" />
          </Button>
          <Button 
            variant="ghost" 
            size="icon" 
            className="h-8 w-8 text-destructive hover:text-destructive"
            onClick={() => onDelete(feature.id)}
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function FeaturesPage() {
  const { features, setFeatures, updateFeature, deleteFeature: removeFeature, addFeature } = useCMS();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingFeature, setEditingFeature] = useState<Feature | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const sortedFeatures = [...features].sort((a, b) => a.order - b.order);
  const activeFeatures = sortedFeatures.filter(f => f.isActive);

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    
    if (over && active.id !== over.id) {
      const oldIndex = sortedFeatures.findIndex(f => f.id === active.id);
      const newIndex = sortedFeatures.findIndex(f => f.id === over.id);
      
      const reorderedFeatures = arrayMove(sortedFeatures, oldIndex, newIndex);
      const updatedFeatures = reorderedFeatures.map((f, index) => ({
        ...f,
        order: index + 1,
      }));
      
      setFeatures(updatedFeatures);
    }
  };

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

      {/* Stats */}
      <div className="flex gap-4 flex-wrap">
        <div className="bg-card rounded-lg border border-border px-4 py-2">
          <span className="text-sm text-muted-foreground">Total: </span>
          <span className="font-semibold">{features.length}</span>
        </div>
        <div className="bg-card rounded-lg border border-border px-4 py-2">
          <span className="text-sm text-muted-foreground">Active: </span>
          <span className="font-semibold text-green-600">{activeFeatures.length}</span>
        </div>
        <div className="bg-card rounded-lg border border-border px-4 py-2">
          <span className="text-sm text-muted-foreground">Visible on mobile: </span>
          <span className="font-semibold text-blue-600">{Math.min(activeFeatures.length, 8)}</span>
        </div>
        {activeFeatures.length > 8 && (
          <div className="bg-orange-500/10 text-orange-700 rounded-lg px-4 py-2">
            <span className="text-sm">+{activeFeatures.length - 7} in "More" menu</span>
          </div>
        )}
      </div>

      {/* Features List */}
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext items={sortedFeatures.map(f => f.id)} strategy={verticalListSortingStrategy}>
          <div className="space-y-3">
            {sortedFeatures.map((feature, index) => (
              <SortableFeatureCard
                key={feature.id}
                feature={feature}
                index={index}
                activeCount={activeFeatures.length}
                onEdit={handleEdit}
                onDelete={handleDelete}
                onToggleActive={toggleActive}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>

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
