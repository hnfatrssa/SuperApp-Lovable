import { useState, useEffect, useRef } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import type { NavItem } from '@/lib/mock-data';
import { 
  Upload, X, Check,
  Home, Grid3X3, Newspaper, User, Settings, Bell,
  Calendar, MessageSquare, Search, Heart, Star, Bookmark,
  type LucideIcon
} from 'lucide-react';

const iconOptions: { name: string; icon: LucideIcon }[] = [
  { name: 'Home', icon: Home },
  { name: 'Grid3X3', icon: Grid3X3 },
  { name: 'Newspaper', icon: Newspaper },
  { name: 'User', icon: User },
  { name: 'Settings', icon: Settings },
  { name: 'Bell', icon: Bell },
  { name: 'Calendar', icon: Calendar },
  { name: 'MessageSquare', icon: MessageSquare },
  { name: 'Search', icon: Search },
  { name: 'Heart', icon: Heart },
  { name: 'Star', icon: Star },
  { name: 'Bookmark', icon: Bookmark },
];

interface NavItemDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  navItem?: NavItem | null;
  onSave: (navItem: Omit<NavItem, 'id'> & { id?: string }) => void;
}

export function NavItemDialog({ open, onOpenChange, navItem, onSave }: NavItemDialogProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [formData, setFormData] = useState({
    label: '',
    icon: 'Home',
    iconType: 'lucide' as NavItem['iconType'],
    order: 1,
    destinationType: 'internal' as NavItem['destinationType'],
    destinationTarget: '/',
  });

  useEffect(() => {
    if (navItem) {
      setFormData({
        label: navItem.label,
        icon: navItem.icon,
        iconType: navItem.iconType || 'lucide',
        order: navItem.order,
        destinationType: navItem.destinationType,
        destinationTarget: navItem.destinationTarget,
      });
    } else {
      setFormData({
        label: '',
        icon: 'Home',
        iconType: 'lucide',
        order: 1,
        destinationType: 'internal',
        destinationTarget: '/',
      });
    }
  }, [navItem, open]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 500 * 1024) {
        alert('Icon must be less than 500KB');
        return;
      }
      if (!['image/png', 'image/svg+xml'].includes(file.type)) {
        alert('Only PNG or SVG icons are allowed');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({
          ...prev,
          icon: reader.result as string,
          iconType: 'image',
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const clearImage = () => {
    setFormData(prev => ({
      ...prev,
      icon: 'Home',
      iconType: 'lucide',
    }));
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...(navItem ? { id: navItem.id } : {}),
      ...formData,
    });
    onOpenChange(false);
  };

  const SelectedIconComponent = iconOptions.find(i => i.name === formData.icon)?.icon || Home;

  const renderIconPreview = (isActive: boolean) => {
    if (formData.iconType === 'image' && formData.icon?.startsWith('data:')) {
      return (
        <img 
          src={formData.icon} 
          alt="Icon" 
          className={cn('w-5 h-5', !isActive && 'opacity-50')}
        />
      );
    }
    return <SelectedIconComponent className={cn('w-5 h-5', isActive ? 'text-primary' : 'text-muted-foreground')} />;
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{navItem ? 'Edit Navigation Item' : 'Add Navigation Item'}</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="label">Label *</Label>
            <Input
              id="label"
              value={formData.label}
              onChange={(e) => setFormData(prev => ({ ...prev, label: e.target.value }))}
              placeholder="Nav label"
              required
            />
          </div>

          {/* Icon Selection */}
          <div className="space-y-3">
            <Label>Icon</Label>
            
            {/* Icon Type Tabs */}
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setFormData(prev => ({ ...prev, iconType: 'lucide', icon: prev.iconType === 'lucide' ? prev.icon : 'Home' }))}
                className={cn(
                  'flex-1 px-3 py-2 rounded-md text-sm font-medium transition-colors',
                  formData.iconType === 'lucide'
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-muted-foreground hover:bg-muted/80'
                )}
              >
                Choose Icon
              </button>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className={cn(
                  'flex-1 px-3 py-2 rounded-md text-sm font-medium transition-colors',
                  formData.iconType === 'image'
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-muted-foreground hover:bg-muted/80'
                )}
              >
                Upload Icon
              </button>
            </div>

            {/* Lucide Icon Picker */}
            {formData.iconType === 'lucide' && (
              <div className="grid grid-cols-6 gap-2 p-3 bg-muted/50 rounded-lg border border-border">
                {iconOptions.map(({ name, icon: IconComponent }) => (
                  <button
                    key={name}
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, icon: name }))}
                    className={cn(
                      'relative p-2.5 rounded-lg transition-all flex items-center justify-center',
                      'hover:bg-background hover:shadow-sm',
                      formData.icon === name 
                        ? 'bg-primary text-primary-foreground shadow-sm ring-2 ring-primary ring-offset-2' 
                        : 'bg-background text-muted-foreground hover:text-foreground'
                    )}
                    title={name}
                  >
                    <IconComponent className="w-5 h-5" />
                    {formData.icon === name && (
                      <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
                        <Check className="w-2.5 h-2.5 text-white" />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            )}

            {/* Image Upload */}
            {formData.iconType === 'image' && (
              <div className="space-y-2">
                {formData.icon && formData.icon.startsWith('data:') ? (
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg border border-border overflow-hidden bg-muted flex items-center justify-center">
                      <img src={formData.icon} alt="Icon" className="w-6 h-6 object-contain" />
                    </div>
                    <button
                      type="button"
                      onClick={clearImage}
                      className="text-sm text-destructive hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className={cn(
                      'w-full h-20 rounded-lg border-2 border-dashed border-border',
                      'flex flex-col items-center justify-center gap-1',
                      'text-muted-foreground hover:border-primary/50 hover:bg-muted/50 transition-colors'
                    )}
                  >
                    <Upload className="w-5 h-5" />
                    <span className="text-xs">PNG or SVG • Max 500KB</span>
                  </button>
                )}
              </div>
            )}

            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/svg+xml"
              onChange={handleImageUpload}
              className="hidden"
            />
          </div>

          {/* Icon Preview - Active/Inactive */}
          <div className="space-y-2">
            <Label>Icon Preview</Label>
            <div className="flex gap-4">
              <div className="flex flex-col items-center gap-1 p-3 bg-muted/50 rounded-lg border border-border">
                {renderIconPreview(false)}
                <span className="text-xs text-muted-foreground">Inactive</span>
              </div>
              <div className="flex flex-col items-center gap-1 p-3 bg-primary/5 rounded-lg border border-primary/20">
                {renderIconPreview(true)}
                <span className="text-xs text-primary font-medium">Active</span>
              </div>
            </div>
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

          <div className="space-y-2">
            <Label htmlFor="destinationType">Destination Type</Label>
            <select
              id="destinationType"
              value={formData.destinationType}
              onChange={(e) => setFormData(prev => ({ ...prev, destinationType: e.target.value as NavItem['destinationType'] }))}
              className={cn(
                'w-full h-10 px-3 rounded-md border border-input bg-background',
                'text-sm focus:outline-none focus:ring-2 focus:ring-ring'
              )}
            >
              <option value="internal">Internal Route</option>
              <option value="webview">Webview</option>
            </select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="destinationTarget">Target</Label>
            <Input
              id="destinationTarget"
              value={formData.destinationTarget}
              onChange={(e) => setFormData(prev => ({ ...prev, destinationTarget: e.target.value }))}
              placeholder={formData.destinationType === 'internal' ? '/' : 'https://...'}
            />
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">
              {navItem ? 'Update' : 'Add'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
