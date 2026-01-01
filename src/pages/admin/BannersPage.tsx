import { useState } from 'react';
import { Plus, Pencil, Trash2, GripVertical, Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { mockBanners, type Banner } from '@/lib/mock-data';
import { cn } from '@/lib/utils';
import { BannerDialog } from '@/components/admin/BannerDialog';

export default function BannersPage() {
  const [banners, setBanners] = useState<Banner[]>(mockBanners);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingBanner, setEditingBanner] = useState<Banner | null>(null);

  const toggleActive = (id: string) => {
    setBanners(prev => prev.map(b => 
      b.id === id ? { ...b, isActive: !b.isActive } : b
    ));
  };

  const deleteBanner = (id: string) => {
    if (confirm('Are you sure you want to delete this banner?')) {
      setBanners(prev => prev.filter(b => b.id !== id));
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
      setBanners(prev => prev.map(b => 
        b.id === bannerData.id ? { ...b, ...bannerData } as Banner : b
      ));
    } else {
      const newBanner: Banner = {
        ...bannerData,
        id: `banner-${Date.now()}`,
      };
      setBanners(prev => [...prev, newBanner]);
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

      {/* Banners List */}
      <div className="bg-card rounded-xl border border-border overflow-hidden">
        <div className="grid grid-cols-12 gap-4 p-4 bg-muted/50 text-sm font-medium text-muted-foreground border-b border-border">
          <div className="col-span-1"></div>
          <div className="col-span-4">Title</div>
          <div className="col-span-2">Link Type</div>
          <div className="col-span-2">Status</div>
          <div className="col-span-1">Order</div>
          <div className="col-span-2 text-right">Actions</div>
        </div>

        <div className="divide-y divide-border">
          {banners.sort((a, b) => a.order - b.order).map((banner) => (
            <div 
              key={banner.id}
              className="grid grid-cols-12 gap-4 p-4 items-center hover:bg-muted/30 transition-colors"
            >
              <div className="col-span-1">
                <button className="text-muted-foreground hover:text-foreground cursor-grab">
                  <GripVertical className="w-5 h-5" />
                </button>
              </div>
              
              <div className="col-span-4">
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
                  onClick={() => toggleActive(banner.id)}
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
                <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleEdit(banner)}>
                  <Pencil className="w-4 h-4" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="h-8 w-8 text-destructive hover:text-destructive"
                  onClick={() => deleteBanner(banner.id)}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>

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
