import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { cn } from '@/lib/utils';
import type { Feature } from '@/lib/mock-data';

const iconOptions = [
  'Users', 'FileText', 'Calendar', 'MessageSquare', 'BookOpen', 
  'HelpCircle', 'Briefcase', 'Send', 'Home', 'Heart', 'Settings',
  'Bell', 'Map', 'CreditCard', 'ShoppingBag', 'Clipboard'
];

interface FeatureDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  feature?: Feature | null;
  onSave: (feature: Omit<Feature, 'id'> & { id?: string }) => void;
}

export function FeatureDialog({ open, onOpenChange, feature, onSave }: FeatureDialogProps) {
  const [formData, setFormData] = useState({
    label: '',
    icon: 'Users',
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
        description: '',
        openType: 'placeholder',
        target: '',
        isActive: true,
        order: 1,
      });
    }
  }, [feature, open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...(feature ? { id: feature.id } : {}),
      ...formData,
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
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

          <div className="space-y-2">
            <Label htmlFor="icon">Icon</Label>
            <select
              id="icon"
              value={formData.icon}
              onChange={(e) => setFormData(prev => ({ ...prev, icon: e.target.value }))}
              className={cn(
                'w-full h-10 px-3 rounded-md border border-input bg-background',
                'text-sm focus:outline-none focus:ring-2 focus:ring-ring'
              )}
            >
              {iconOptions.map(icon => (
                <option key={icon} value={icon}>{icon}</option>
              ))}
            </select>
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
