import { useState } from 'react';
import { 
  GripVertical, Save, Plus, Pencil, Trash2,
  Home, Grid3X3, Newspaper, User, Settings, Bell,
  Calendar, MessageSquare, Search, Heart, Star, Bookmark,
  type LucideIcon
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCMS } from '@/contexts/CMSContext';
import type { NavItem } from '@/lib/mock-data';
import { cn } from '@/lib/utils';
import { NavItemDialog } from '@/components/admin/NavItemDialog';
import { toast } from 'sonner';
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
  Home, Grid3X3, Newspaper, User, Settings, Bell,
  Calendar, MessageSquare, Search, Heart, Star, Bookmark,
};

const navigationTips = [
  {
    title: "Drag to reorder",
    description: "Drag items using the grip handle to change their position in the bottom navigation."
  },
  {
    title: "Upload custom icons",
    description: "Use Lucide icons or upload your own PNG/SVG icons for each nav item."
  },
  {
    title: "Maximum 4-5 items",
    description: "Keep navigation simple with 4-5 items for the best mobile experience."
  },
];

interface SortableNavRowProps {
  item: NavItem;
  onEdit: (item: NavItem) => void;
  onDelete: (id: string) => void;
}

function SortableNavRow({ item, onEdit, onDelete }: SortableNavRowProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: item.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const renderIcon = () => {
    if (item.iconType === 'image' && item.icon?.startsWith('data:')) {
      return <img src={item.icon} alt={item.label} className="w-5 h-5 object-contain" />;
    }
    const IconComponent = iconMap[item.icon] || Home;
    return <IconComponent className="w-5 h-5 text-muted-foreground" />;
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        'grid grid-cols-12 gap-4 p-4 items-center hover:bg-muted/30 transition-colors',
        isDragging && 'opacity-50 bg-muted/50'
      )}
    >
      <div className="col-span-1">
        <button 
          className="text-muted-foreground hover:text-foreground cursor-grab active:cursor-grabbing"
          {...attributes}
          {...listeners}
        >
          <GripVertical className="w-5 h-5" />
        </button>
      </div>
      
      <div className="col-span-2 flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center">
          {renderIcon()}
        </div>
        <span className="font-medium text-foreground">{item.label}</span>
      </div>
      
      <div className="col-span-2">
        <span className="text-sm text-muted-foreground">
          {item.iconType === 'image' ? 'Custom' : item.icon}
        </span>
      </div>
      
      <div className="col-span-2">
        <span className={cn(
          'inline-flex items-center px-2 py-1 rounded-md text-xs font-medium',
          item.destinationType === 'internal' && 'bg-blue-500/10 text-blue-600',
          item.destinationType === 'webview' && 'bg-purple-500/10 text-purple-600',
        )}>
          {item.destinationType}
        </span>
      </div>
      
      <div className="col-span-3">
        <span className="text-sm text-muted-foreground truncate block">
          {item.destinationTarget}
        </span>
      </div>
      
      <div className="col-span-1">
        <span className="text-sm text-muted-foreground">{item.order}</span>
      </div>
      
      <div className="col-span-1 flex items-center gap-1">
        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => onEdit(item)}>
          <Pencil className="w-4 h-4" />
        </Button>
        <Button 
          variant="ghost" 
          size="icon" 
          className="h-8 w-8 text-destructive hover:text-destructive"
          onClick={() => onDelete(item.id)}
        >
          <Trash2 className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}

export default function NavigationPage() {
  const { navItems, setNavItems, updateNavItem, deleteNavItem: removeNavItem, addNavItem } = useCMS();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<NavItem | null>(null);
  const [previewActiveIndex, setPreviewActiveIndex] = useState(0);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const sortedNavItems = [...navItems].sort((a, b) => a.order - b.order);

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    
    if (over && active.id !== over.id) {
      const oldIndex = sortedNavItems.findIndex(item => item.id === active.id);
      const newIndex = sortedNavItems.findIndex(item => item.id === over.id);
      
      const reorderedItems = arrayMove(sortedNavItems, oldIndex, newIndex);
      const updatedItems = reorderedItems.map((item, index) => ({
        ...item,
        order: index + 1,
      }));
      
      setNavItems(updatedItems);
    }
  };

  const handleSave = () => {
    toast.success('Navigation saved successfully!');
  };

  const handleCreate = () => {
    setEditingItem(null);
    setDialogOpen(true);
  };

  const handleEdit = (item: NavItem) => {
    setEditingItem(item);
    setDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this navigation item?')) {
      removeNavItem(id);
    }
  };

  const handleSaveItem = (itemData: Omit<NavItem, 'id'> & { id?: string }) => {
    if (itemData.id) {
      updateNavItem(itemData.id, itemData);
    } else {
      addNavItem(itemData as Omit<NavItem, 'id'>);
    }
  };

  const renderPreviewIcon = (item: NavItem, isActive: boolean) => {
    if (item.iconType === 'image' && item.icon?.startsWith('data:')) {
      return (
        <img 
          src={item.icon} 
          alt={item.label} 
          className={cn('w-5 h-5 object-contain', !isActive && 'opacity-50')} 
        />
      );
    }
    const IconComponent = iconMap[item.icon] || Home;
    return (
      <IconComponent className={cn(
        'w-5 h-5 transition-transform',
        isActive ? 'text-primary scale-110' : 'text-muted-foreground'
      )} />
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Navigation</h1>
          <p className="text-muted-foreground mt-1">
            Configure the bottom navigation for the mobile app
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="gap-2" onClick={handleCreate}>
            <Plus className="w-4 h-4" />
            Add Item
          </Button>
          <Button 
            className="gap-2" 
            onClick={handleSave}
          >
            <Save className="w-4 h-4" />
            Save Changes
          </Button>
        </div>
      </div>

      {/* Quick Guide */}
      <QuickGuide title="Navigation Guide" tips={navigationTips} />

      {/* Navigation Items */}
      <div className="bg-card rounded-xl border border-border overflow-hidden">
        <div className="grid grid-cols-12 gap-4 p-4 bg-muted/50 text-sm font-medium text-muted-foreground border-b border-border">
          <div className="col-span-1"></div>
          <div className="col-span-2">Label</div>
          <div className="col-span-2">Icon</div>
          <div className="col-span-2">Destination Type</div>
          <div className="col-span-3">Target</div>
          <div className="col-span-1">Order</div>
          <div className="col-span-1">Actions</div>
        </div>

        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext items={sortedNavItems.map(item => item.id)} strategy={verticalListSortingStrategy}>
            <div className="divide-y divide-border">
              {sortedNavItems.map((item) => (
                <SortableNavRow
                  key={item.id}
                  item={item}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>

        {navItems.length === 0 && (
          <div className="p-12 text-center">
            <p className="text-muted-foreground">No navigation items. Add your first item.</p>
          </div>
        )}
      </div>

      {/* Mobile Preview */}
      <div className="bg-card rounded-xl border border-border p-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">Mobile Preview</h2>
        <p className="text-sm text-muted-foreground mb-4">Click on nav items to see active/inactive states</p>
        
        <div className="bg-muted rounded-xl p-6">
          <div className="max-w-md mx-auto">
            {/* Phone Frame */}
            <div className="bg-background rounded-[2rem] shadow-xl overflow-hidden border-4 border-foreground/10">
              {/* Status Bar */}
              <div className="h-6 bg-foreground/5 flex items-center justify-center">
                <div className="w-16 h-1 bg-foreground/20 rounded-full" />
              </div>
              
              {/* Screen Content */}
              <div className="h-48 bg-muted/30 flex items-center justify-center">
                <span className="text-muted-foreground text-sm">App Content</span>
              </div>
              
              {/* Bottom Navigation */}
              <div className="bg-card border-t border-border">
                <div className="flex items-center justify-around h-16 px-2">
                  {sortedNavItems.map((item, index) => (
                    <button
                      key={item.id}
                      onClick={() => setPreviewActiveIndex(index)}
                      className={cn(
                        'flex flex-col items-center justify-center flex-1 h-full transition-colors',
                        previewActiveIndex === index 
                          ? 'text-primary' 
                          : 'text-muted-foreground hover:text-foreground'
                      )}
                    >
                      {renderPreviewIcon(item, previewActiveIndex === index)}
                      <span className={cn(
                        'text-xs mt-1',
                        previewActiveIndex === index && 'font-semibold'
                      )}>
                        {item.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Home Indicator */}
              <div className="h-5 bg-card flex items-center justify-center">
                <div className="w-24 h-1 bg-foreground/20 rounded-full" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <NavItemDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        navItem={editingItem}
        onSave={handleSaveItem}
      />
    </div>
  );
}
