import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import type { NavItem } from '@/lib/mock-data';

const iconOptions = [
  'Home', 'Grid3X3', 'Newspaper', 'User', 'Settings', 'Bell',
  'Calendar', 'MessageSquare', 'Search', 'Heart', 'Star', 'Bookmark'
];

interface NavItemDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  navItem?: NavItem | null;
  onSave: (navItem: Omit<NavItem, 'id'> & { id?: string }) => void;
}

export function NavItemDialog({ open, onOpenChange, navItem, onSave }: NavItemDialogProps) {
  const [formData, setFormData] = useState({
    label: '',
    icon: 'Home',
    order: 1,
    destinationType: 'internal' as NavItem['destinationType'],
    destinationTarget: '/',
  });

  useEffect(() => {
    if (navItem) {
      setFormData({
        label: navItem.label,
        icon: navItem.icon,
        order: navItem.order,
        destinationType: navItem.destinationType,
        destinationTarget: navItem.destinationTarget,
      });
    } else {
      setFormData({
        label: '',
        icon: 'Home',
        order: 1,
        destinationType: 'internal',
        destinationTarget: '/',
      });
    }
  }, [navItem, open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...(navItem ? { id: navItem.id } : {}),
      ...formData,
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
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

          <div className="grid grid-cols-2 gap-4">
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
