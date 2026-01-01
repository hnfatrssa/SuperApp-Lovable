import { useState, useEffect, useRef } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { 
  Upload, X, Check,
  Users, FileText, Calendar, MessageSquare, BookOpen, 
  HelpCircle, Briefcase, Send, Home, Heart, Settings,
  Bell, Map, CreditCard, ShoppingBag, Clipboard, Star,
  Zap, Globe, Lock, Mail, Phone, Camera, Music, Video,
  Folder, Download, Upload as UploadIcon, Share2, Link,
  type LucideIcon
} from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Feature } from '@/lib/mock-data';

const iconOptions: { name: string; icon: LucideIcon }[] = [
  { name: 'Users', icon: Users },
  { name: 'FileText', icon: FileText },
  { name: 'Calendar', icon: Calendar },
  { name: 'MessageSquare', icon: MessageSquare },
  { name: 'BookOpen', icon: BookOpen },
  { name: 'HelpCircle', icon: HelpCircle },
  { name: 'Briefcase', icon: Briefcase },
  { name: 'Send', icon: Send },
  { name: 'Home', icon: Home },
  { name: 'Heart', icon: Heart },
  { name: 'Settings', icon: Settings },
  { name: 'Bell', icon: Bell },
  { name: 'Map', icon: Map },
  { name: 'CreditCard', icon: CreditCard },
  { name: 'ShoppingBag', icon: ShoppingBag },
  { name: 'Clipboard', icon: Clipboard },
  { name: 'Star', icon: Star },
  { name: 'Zap', icon: Zap },
  { name: 'Globe', icon: Globe },
  { name: 'Lock', icon: Lock },
  { name: 'Mail', icon: Mail },
  { name: 'Phone', icon: Phone },
  { name: 'Camera', icon: Camera },
  { name: 'Music', icon: Music },
  { name: 'Video', icon: Video },
  { name: 'Folder', icon: Folder },
  { name: 'Download', icon: Download },
  { name: 'Upload', icon: UploadIcon },
  { name: 'Share2', icon: Share2 },
  { name: 'Link', icon: Link },
];

const colorOptions = [
  { name: 'Purple', value: '#8B5CF6' },
  { name: 'Blue', value: '#3B82F6' },
  { name: 'Cyan', value: '#06B6D4' },
  { name: 'Teal', value: '#14B8A6' },
  { name: 'Green', value: '#10B981' },
  { name: 'Lime', value: '#84CC16' },
  { name: 'Yellow', value: '#F59E0B' },
  { name: 'Orange', value: '#F97316' },
  { name: 'Red', value: '#EF4444' },
  { name: 'Pink', value: '#EC4899' },
  { name: 'Indigo', value: '#6366F1' },
  { name: 'Slate', value: '#64748B' },
];

const shapeOptions: { name: string; value: Feature['iconShape']; className: string }[] = [
  { name: 'Rounded', value: 'rounded', className: 'rounded-xl' },
  { name: 'Circle', value: 'circle', className: 'rounded-full' },
  { name: 'Square', value: 'square', className: 'rounded-md' },
];

interface FeatureDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  feature?: Feature | null;
  onSave: (feature: Omit<Feature, 'id'> & { id?: string }) => void;
}

export function FeatureDialog({ open, onOpenChange, feature, onSave }: FeatureDialogProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [formData, setFormData] = useState({
    label: '',
    icon: 'Users',
    iconType: 'lucide' as Feature['iconType'],
    iconColor: '#8B5CF6',
    iconShape: 'rounded' as Feature['iconShape'],
    description: '',
    openType: 'placeholder' as Feature['openType'],
    target: '',
    isActive: true,
    order: 1,
  });

  useEffect(() => {
    if (feature) {
      setFormData({
        label: feature.label,
        icon: feature.icon,
        iconType: feature.iconType || 'lucide',
        iconColor: feature.iconColor || '#8B5CF6',
        iconShape: feature.iconShape || 'rounded',
        description: feature.description || '',
        openType: feature.openType,
        target: feature.target,
        isActive: feature.isActive,
        order: feature.order,
      });
    } else {
      setFormData({
        label: '',
        icon: 'Users',
        iconType: 'lucide',
        iconColor: '#8B5CF6',
        iconShape: 'rounded',
        description: '',
        openType: 'placeholder',
        target: '',
        isActive: true,
        order: 1,
      });
    }
  }, [feature, open]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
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
      icon: 'Users',
      iconType: 'lucide',
    }));
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...(feature ? { id: feature.id } : {}),
      ...formData,
    });
    onOpenChange(false);
  };

  const getShapeClassName = (shape: Feature['iconShape']) => {
    switch (shape) {
      case 'circle': return 'rounded-full';
      case 'square': return 'rounded-md';
      default: return 'rounded-xl';
    }
  };

  const SelectedIconComponent = iconOptions.find(i => i.name === formData.icon)?.icon || Users;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{feature ? 'Edit Feature' : 'Create Feature'}</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="label">Label *</Label>
            <Input
              id="label"
              value={formData.label}
              onChange={(e) => setFormData(prev => ({ ...prev, label: e.target.value }))}
              placeholder="Feature name"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              placeholder="Short description"
              rows={2}
            />
          </div>

          {/* Icon Selection */}
          <div className="space-y-3">
            <Label>Icon</Label>
            
            {/* Icon Type Tabs */}
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setFormData(prev => ({ ...prev, iconType: 'lucide', icon: prev.iconType === 'lucide' ? prev.icon : 'Users' }))}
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
                Upload Image
              </button>
            </div>

            {/* Lucide Icon Picker Grid */}
            {formData.iconType === 'lucide' && (
              <div className="grid grid-cols-6 gap-2 p-3 bg-muted/50 rounded-lg border border-border max-h-36 overflow-y-auto">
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
                  <div className="relative inline-block">
                    <div className={cn(
                      'w-16 h-16 border border-border overflow-hidden bg-muted',
                      getShapeClassName(formData.iconShape)
                    )}>
                      <img
                        src={formData.icon}
                        alt="Feature icon"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={clearImage}
                      className="absolute -top-2 -right-2 w-6 h-6 bg-destructive text-destructive-foreground rounded-full flex items-center justify-center hover:bg-destructive/90"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className={cn(
                      'w-full h-20 rounded-xl border-2 border-dashed border-border',
                      'flex flex-col items-center justify-center gap-2',
                      'text-muted-foreground hover:border-primary/50 hover:bg-muted/50 transition-colors'
                    )}
                  >
                    <Upload className="w-5 h-5" />
                    <span className="text-xs">Click to upload icon image</span>
                  </button>
                )}
              </div>
            )}

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />
          </div>

          {/* Color & Shape Section */}
          <div className="space-y-3">
            <div className="flex items-center gap-4">
              {/* Preview */}
              <div className="flex flex-col items-center gap-1.5">
                <Label className="text-xs text-muted-foreground">Preview</Label>
                <div
                  className={cn(
                    'w-12 h-12 flex items-center justify-center overflow-hidden',
                    getShapeClassName(formData.iconShape)
                  )}
                  style={{ backgroundColor: formData.iconType === 'image' ? undefined : `${formData.iconColor}20` }}
                >
                  {formData.iconType === 'image' && formData.icon?.startsWith('data:') ? (
                    <img src={formData.icon} alt="" className="w-full h-full object-cover" />
                  ) : (
                    <SelectedIconComponent className="w-6 h-6" style={{ color: formData.iconColor }} />
                  )}
                </div>
              </div>

              {/* Shape Picker */}
              <div className="flex-1 space-y-1.5">
                <Label className="text-xs text-muted-foreground">Shape</Label>
                <div className="flex gap-2">
                  {shapeOptions.map((shape) => (
                    <button
                      key={shape.value}
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, iconShape: shape.value }))}
                      className={cn(
                        'flex-1 px-2 py-1.5 text-xs font-medium transition-colors border',
                        shape.className,
                        formData.iconShape === shape.value
                          ? 'border-primary bg-primary/10 text-primary'
                          : 'border-border bg-background text-muted-foreground hover:bg-muted'
                      )}
                    >
                      {shape.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Color Picker */}
            {formData.iconType === 'lucide' && (
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">Color</Label>
                <div className="grid grid-cols-6 gap-2">
                  {colorOptions.map((color) => (
                    <button
                      key={color.value}
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, iconColor: color.value }))}
                      className={cn(
                        'w-full aspect-square rounded-lg transition-all flex items-center justify-center',
                        formData.iconColor === color.value && 'ring-2 ring-offset-2 ring-foreground/50'
                      )}
                      style={{ backgroundColor: color.value }}
                      title={color.name}
                    >
                      {formData.iconColor === color.value && (
                        <Check className="w-4 h-4 text-white" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="openType">Open Type</Label>
              <select
                id="openType"
                value={formData.openType}
                onChange={(e) => setFormData(prev => ({ ...prev, openType: e.target.value as Feature['openType'] }))}
                className={cn(
                  'w-full h-10 px-3 rounded-md border border-input bg-background',
                  'text-sm focus:outline-none focus:ring-2 focus:ring-ring'
                )}
              >
                <option value="placeholder">Placeholder</option>
                <option value="webview">Webview</option>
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
            <Label htmlFor="target">Target</Label>
            <Input
              id="target"
              value={formData.target}
              onChange={(e) => setFormData(prev => ({ ...prev, target: e.target.value }))}
              placeholder={formData.openType === 'placeholder' ? 'feature-id' : 'https://...'}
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
              {feature ? 'Update' : 'Create'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
