import { useState, useEffect, useRef } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Upload, X, Image as ImageIcon, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Banner } from '@/lib/mock-data';

const ALLOWED_EXTENSIONS = ['jpg', 'jpeg', 'png', 'webp'];
const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2MB
const RECOMMENDED_WIDTH = 800;
const RECOMMENDED_HEIGHT = 400;

interface BannerDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  banner?: Banner | null;
  onSave: (banner: Omit<Banner, 'id'> & { id?: string }) => void;
}

const FALLBACK_IMAGES = [
  'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=400&fit=crop',
  'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&h=400&fit=crop',
  'https://images.unsplash.com/photo-1497215842964-222b430dc094?w=800&h=400&fit=crop',
];

export function BannerDialog({ open, onOpenChange, banner, onSave }: BannerDialogProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [formData, setFormData] = useState({
    title: '',
    subtitle: '',
    imageUrl: '/placeholder.svg',
    linkType: 'internal' as Banner['linkType'],
    linkTarget: '',
    isActive: true,
    order: 1,
  });
  const [imageError, setImageError] = useState('');

  const getFallbackImage = (bannerId?: string) => {
    if (!bannerId) return FALLBACK_IMAGES[0];
    const index = parseInt(bannerId.replace('banner-', '')) - 1 || 0;
    return FALLBACK_IMAGES[index % FALLBACK_IMAGES.length];
  };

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
    setImageError('');
  }, [banner, open]);

  const validateAndUploadImage = (file: File) => {
    setImageError('');

    // Check file extension
    const extension = file.name.split('.').pop()?.toLowerCase();
    if (!extension || !ALLOWED_EXTENSIONS.includes(extension)) {
      setImageError(`Invalid format. Allowed: ${ALLOWED_EXTENSIONS.join(', ').toUpperCase()}`);
      return;
    }

    // Check file size
    if (file.size > MAX_FILE_SIZE) {
      setImageError(`File too large. Maximum size: ${MAX_FILE_SIZE / (1024 * 1024)}MB`);
      return;
    }

    // Read and validate dimensions
    const reader = new FileReader();
    reader.onloadend = () => {
      const img = new Image();
      img.onload = () => {
        // Warn if dimensions are too small (but still allow)
        if (img.width < RECOMMENDED_WIDTH || img.height < RECOMMENDED_HEIGHT) {
          console.log(`Image is smaller than recommended ${RECOMMENDED_WIDTH}x${RECOMMENDED_HEIGHT}`);
        }
        setFormData(prev => ({
          ...prev,
          imageUrl: reader.result as string,
        }));
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      validateAndUploadImage(file);
    }
  };

  const clearImage = () => {
    setFormData(prev => ({
      ...prev,
      imageUrl: '/placeholder.svg',
    }));
    setImageError('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...(banner ? { id: banner.id } : {}),
      ...formData,
    });
    onOpenChange(false);
  };

  const hasCustomImage = formData.imageUrl && formData.imageUrl !== '/placeholder.svg';
  const displayImage = hasCustomImage ? formData.imageUrl : getFallbackImage(banner?.id);
  const showPreview = hasCustomImage || banner?.id; // Show preview if custom image OR editing existing banner

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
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
              maxLength={100}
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
              maxLength={200}
            />
          </div>

          {/* Image Upload Section */}
          <div className="space-y-3">
            <Label>Banner Image</Label>
            
            {/* Image Preview */}
            {showPreview ? (
              <div className="relative">
                <div className="aspect-[16/8] rounded-lg border border-border overflow-hidden bg-muted">
                  <img
                    src={displayImage}
                    alt="Banner preview"
                    className="w-full h-full object-cover"
                  />
                </div>
                {hasCustomImage && (
                  <button
                    type="button"
                    onClick={clearImage}
                    className="absolute top-2 right-2 w-8 h-8 bg-destructive text-destructive-foreground rounded-full flex items-center justify-center hover:bg-destructive/90 shadow-lg"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            ) : (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className={cn(
                  'w-full aspect-[16/8] rounded-lg border-2 border-dashed',
                  'flex flex-col items-center justify-center gap-2',
                  'transition-colors',
                  imageError 
                    ? 'border-destructive/50 bg-destructive/5' 
                    : 'border-border hover:border-primary/50 hover:bg-muted/50'
                )}
              >
                <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
                  <Upload className="w-5 h-5 text-muted-foreground" />
                </div>
                <span className="text-sm font-medium text-foreground">Click to upload image</span>
                <span className="text-xs text-muted-foreground">or drag and drop</span>
              </button>
            )}

            {/* Error Message */}
            {imageError && (
              <div className="flex items-center gap-2 p-3 rounded-lg bg-destructive/10 border border-destructive/20">
                <AlertCircle className="w-4 h-4 text-destructive flex-shrink-0" />
                <p className="text-sm text-destructive">{imageError}</p>
              </div>
            )}

            {/* Image Guidelines */}
            <div className="p-3 rounded-lg bg-muted/50 border border-border">
              <div className="flex items-start gap-2">
                <ImageIcon className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                <div className="text-xs text-muted-foreground space-y-1">
                  <p><strong>Formats:</strong> JPG, PNG, WebP</p>
                  <p><strong>Max size:</strong> 2MB</p>
                  <p><strong>Recommended:</strong> 800×400px (16:8 ratio)</p>
                </div>
              </div>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept=".jpg,.jpeg,.png,.webp"
              onChange={handleImageUpload}
              className="hidden"
            />

            {/* Change Image Button */}
            {hasCustomImage && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => fileInputRef.current?.click()}
                className="w-full"
              >
                <Upload className="w-4 h-4 mr-2" />
                Change Image
              </Button>
            )}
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
              maxLength={500}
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
