import { useState } from 'react';
import { 
  DndContext, 
  closestCenter, 
  KeyboardSensor, 
  PointerSensor, 
  useSensor, 
  useSensors,
  DragEndEvent 
} from '@dnd-kit/core';
import { 
  arrayMove, 
  SortableContext, 
  sortableKeyboardCoordinates, 
  verticalListSortingStrategy,
  useSortable 
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Plus, Pencil, Trash2, GripVertical, Eye, EyeOff, Image as ImageIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCMS } from '@/contexts/CMSContext';
import type { Banner } from '@/lib/mock-data';
import { cn } from '@/lib/utils';
import { BannerDialog } from '@/components/admin/BannerDialog';
import { QuickGuide } from '@/components/admin/QuickGuide';

const bannerTips = [
  {
    title: "Drag to reorder",
    description: "Use the grip handle (⋮⋮) to drag and drop banners into your preferred order."
  },
  {
    title: "Toggle visibility",
    description: "Click Active/Hidden to show or hide banners from the mobile app carousel."
  },
  {
    title: "Link types",
    description: "Internal links navigate within the app, Webview opens URLs in-app, External opens in browser."
  },
];

interface SortableBannerRowProps {
  banner: Banner;
  onToggleActive: (id: string) => void;
  onEdit: (banner: Banner) => void;
  onDelete: (id: string) => void;
}

function SortableBannerRow({ banner, onToggleActive, onEdit, onDelete }: SortableBannerRowProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: banner.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const getFallbackImage = (index: number) => {
    const fallbackImages = [
      'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=400&fit=crop',
      'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&h=400&fit=crop',
      'https://images.unsplash.com/photo-1497215842964-222b430dc094?w=800&h=400&fit=crop',
    ];
    return fallbackImages[index % fallbackImages.length];
  };

  const bannerIndex = parseInt(banner.id.replace('banner-', '')) - 1 || 0;
  const displayImage = banner.imageUrl && banner.imageUrl !== '/placeholder.svg' 
    ? banner.imageUrl 
    : getFallbackImage(bannerIndex);

  return (
    <div 
      ref={setNodeRef}
      style={style}
      className={cn(
        'grid grid-cols-12 gap-4 p-4 items-center hover:bg-muted/30 transition-colors border-b border-border last:border-b-0',
        isDragging && 'bg-muted/50 shadow-lg z-50 relative'
      )}
    >
      <div className="col-span-1">
        <button 
          {...attributes}
          {...listeners}
          className="text-muted-foreground hover:text-foreground cursor-grab active:cursor-grabbing touch-none"
        >
          <GripVertical className="w-5 h-5" />
        </button>
      </div>

      {/* Thumbnail */}
      <div className="col-span-1">
        <div className="w-12 h-8 rounded-md overflow-hidden bg-muted border border-border">
          <img 
            src={displayImage} 
            alt={banner.title}
            className="w-full h-full object-cover"
          />
        </div>
      </div>
      
      <div className="col-span-3">
        <p className="font-medium text-foreground">{banner.title}</p>
        {banner.subtitle && (
          <p className="text-sm text-muted-foreground truncate">{banner.subtitle}</p>
        )}
      </div>
      
      <div className="col-span-2">
        <span className={cn(
          'inline-flex items-center px-2 py-1 rounded-md text-xs font-medium',
          banner.linkType === 'internal' && 'bg-blue-500/10 text-blue-600',
          banner.linkType === 'webview' && 'bg-purple-500/10 text-purple-600',
          banner.linkType === 'external' && 'bg-orange-500/10 text-orange-600',
        )}>
          {banner.linkType}
        </span>
      </div>
      
      <div className="col-span-2">
        <button
          onClick={() => onToggleActive(banner.id)}
          className={cn(
            'inline-flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-medium transition-colors',
            banner.isActive 
              ? 'bg-green-500/10 text-green-600' 
              : 'bg-muted text-muted-foreground'
          )}
        >
          {banner.isActive ? (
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
      
      <div className="col-span-1">
        <span className="text-sm text-muted-foreground">{banner.order}</span>
      </div>
      
      <div className="col-span-2 flex items-center justify-end gap-2">
        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => onEdit(banner)}>
          <Pencil className="w-4 h-4" />
        </Button>
        <Button 
          variant="ghost" 
          size="icon" 
          className="h-8 w-8 text-destructive hover:text-destructive"
          onClick={() => onDelete(banner.id)}
        >
          <Trash2 className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}

export default function BannersPage() {
  const { banners, setBanners, updateBanner, deleteBanner: removeBanner, addBanner } = useCMS();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingBanner, setEditingBanner] = useState<Banner | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const sortedBanners = [...banners].sort((a, b) => a.order - b.order);

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const oldIndex = sortedBanners.findIndex(b => b.id === active.id);
      const newIndex = sortedBanners.findIndex(b => b.id === over.id);
      
      const reordered = arrayMove(sortedBanners, oldIndex, newIndex);
      
      // Update order values
      const updatedBanners = reordered.map((banner, index) => ({
        ...banner,
        order: index + 1,
      }));
      
      setBanners(updatedBanners);
    }
  };

  const toggleActive = (id: string) => {
    const banner = banners.find(b => b.id === id);
    if (banner) {
      updateBanner(id, { isActive: !banner.isActive });
    }
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this banner?')) {
      removeBanner(id);
    }
  };

  const handleCreate = () => {
    setEditingBanner(null);
    setDialogOpen(true);
  };

  const handleEdit = (banner: Banner) => {
    setEditingBanner(banner);
    setDialogOpen(true);
  };

  const handleSave = (bannerData: Omit<Banner, 'id'> & { id?: string }) => {
    if (bannerData.id) {
      updateBanner(bannerData.id, bannerData);
    } else {
      addBanner(bannerData);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Banners</h1>
          <p className="text-muted-foreground mt-1">
            Manage carousel banners for the home screen
          </p>
        </div>
        <Button className="gap-2" onClick={handleCreate}>
          <Plus className="w-4 h-4" />
          Add Banner
        </Button>
      </div>

      {/* Quick Guide */}
      <QuickGuide title="Banners Guide" tips={bannerTips} />

      {/* Banners List */}
      <div className="bg-card rounded-xl border border-border overflow-hidden">
        <div className="grid grid-cols-12 gap-4 p-4 bg-muted/50 text-sm font-medium text-muted-foreground border-b border-border">
          <div className="col-span-1"></div>
          <div className="col-span-1">Image</div>
          <div className="col-span-3">Title</div>
          <div className="col-span-2">Link Type</div>
          <div className="col-span-2">Status</div>
          <div className="col-span-1">Order</div>
          <div className="col-span-2 text-right">Actions</div>
        </div>

        <DndContext 
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext 
            items={sortedBanners.map(b => b.id)}
            strategy={verticalListSortingStrategy}
          >
            <div>
              {sortedBanners.map((banner) => (
                <SortableBannerRow
                  key={banner.id}
                  banner={banner}
                  onToggleActive={toggleActive}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>

        {banners.length === 0 && (
          <div className="p-12 text-center">
            <p className="text-muted-foreground">No banners yet. Create your first banner.</p>
          </div>
        )}
      </div>

      <BannerDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        banner={editingBanner}
        onSave={handleSave}
      />
    </div>
  );
}
