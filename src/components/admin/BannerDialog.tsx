import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { cn } from '@/lib/utils';
import type { Banner } from '@/lib/mock-data';

interface BannerDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  banner?: Banner | null;
  onSave: (banner: Omit<Banner, 'id'> & { id?: string }) => void;
}

export function BannerDialog({ open, onOpenChange, banner, onSave }: BannerDialogProps) {
  const [formData, setFormData] = useState({
    title: '',
    subtitle: '',
    imageUrl: '/placeholder.svg',
    linkType: 'internal' as Banner['linkType'],
    linkTarget: '',
    isActive: true,
    order: 1,
  });

  useEffect(() => {
    if (banner) {
      setFormData({
        title: banner.title,
        subtitle: banner.subtitle || '',
        imageUrl: banner.imageUrl,
        linkType: banner.linkType,
        linkTarget: banner.linkTarget,
        isActive: banner.isActive,
        order: banner.order,
      });
    } else {
      setFormData({
        title: '',
        subtitle: '',
        imageUrl: '/placeholder.svg',
        linkType: 'internal',
        linkTarget: '',
        isActive: true,
        order: 1,
      });
    }
  }, [banner, open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...(banner ? { id: banner.id } : {}),
      ...formData,
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{banner ? 'Edit Banner' : 'Create Banner'}</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Title *</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
              placeholder="Banner title"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="subtitle">Subtitle</Label>
            <Textarea
              id="subtitle"
              value={formData.subtitle}
              onChange={(e) => setFormData(prev => ({ ...prev, subtitle: e.target.value }))}
              placeholder="Optional subtitle text"
              rows={2}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="imageUrl">Image URL</Label>
            <Input
              id="imageUrl"
              value={formData.imageUrl}
              onChange={(e) => setFormData(prev => ({ ...prev, imageUrl: e.target.value }))}
              placeholder="https://..."
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="linkType">Link Type</Label>
              <select
                id="linkType"
                value={formData.linkType}
                onChange={(e) => setFormData(prev => ({ ...prev, linkType: e.target.value as Banner['linkType'] }))}
                className={cn(
                  'w-full h-10 px-3 rounded-md border border-input bg-background',
                  'text-sm focus:outline-none focus:ring-2 focus:ring-ring'
                )}
              >
                <option value="internal">Internal Page</option>
                <option value="webview">Webview</option>
                <option value="external">External URL</option>
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="order">Order</Label>
              <Input
                id="order"
                type="number"
                value={formData.order}
                onChange={(e) => setFormData(prev => ({ ...prev, order: parseInt(e.target.value) || 1 }))}
                min={1}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="linkTarget">Link Target</Label>
            <Input
              id="linkTarget"
              value={formData.linkTarget}
              onChange={(e) => setFormData(prev => ({ ...prev, linkTarget: e.target.value }))}
              placeholder={formData.linkType === 'internal' ? '/news/article-id' : 'https://...'}
            />
          </div>

          <div className="flex items-center justify-between">
            <Label htmlFor="isActive">Active</Label>
            <Switch
              id="isActive"
              checked={formData.isActive}
              onCheckedChange={(checked) => setFormData(prev => ({ ...prev, isActive: checked }))}
            />
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">
              {banner ? 'Update' : 'Create'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
