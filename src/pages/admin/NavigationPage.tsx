import { useState } from 'react';
import { GripVertical, Save, Plus, Pencil, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCMS } from '@/contexts/CMSContext';
import type { NavItem } from '@/lib/mock-data';
import { cn } from '@/lib/utils';
import { NavItemDialog } from '@/components/admin/NavItemDialog';
import { toast } from 'sonner';
import { QuickGuide } from '@/components/admin/QuickGuide';

const navigationTips = [
  {
    title: "Bottom navigation bar",
    description: "These items appear in the mobile app's bottom navigation bar (max 4-5 recommended)."
  },
  {
    title: "Icon names",
    description: "Use Lucide icon names like Home, Grid3X3, Newspaper, User for navigation icons."
  },
  {
    title: "Destination types",
    description: "Internal navigates within the app, Webview opens external URLs in the app browser."
  },
];

export default function NavigationPage() {
  const { navItems, updateNavItem, deleteNavItem: removeNavItem, addNavItem } = useCMS();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<NavItem | null>(null);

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

        <div className="divide-y divide-border">
          {[...navItems].sort((a, b) => a.order - b.order).map((item) => (
            <div 
              key={item.id}
              className="grid grid-cols-12 gap-4 p-4 items-center hover:bg-muted/30 transition-colors"
            >
              <div className="col-span-1">
                <button className="text-muted-foreground hover:text-foreground cursor-grab">
                  <GripVertical className="w-5 h-5" />
                </button>
              </div>
              
              <div className="col-span-2">
                <span className="font-medium text-foreground">{item.label}</span>
              </div>
              
              <div className="col-span-2">
                <span className="text-sm text-muted-foreground">{item.icon}</span>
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
                <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleEdit(item)}>
                  <Pencil className="w-4 h-4" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="h-8 w-8 text-destructive hover:text-destructive"
                  onClick={() => handleDelete(item.id)}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        {navItems.length === 0 && (
          <div className="p-12 text-center">
            <p className="text-muted-foreground">No navigation items. Add your first item.</p>
          </div>
        )}
      </div>

      {/* Preview */}
      <div className="bg-card rounded-xl border border-border p-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">Preview</h2>
        <div className="bg-muted rounded-xl p-4">
          <div className="max-w-md mx-auto bg-background rounded-2xl shadow-lg overflow-hidden">
            <div className="h-8 bg-muted/50" />
            <div className="flex items-center justify-around p-3 border-t border-border">
              {[...navItems].sort((a, b) => a.order - b.order).map((item) => (
                <div key={item.id} className="flex flex-col items-center">
                  <div className="w-6 h-6 rounded bg-muted mb-1" />
                  <span className="text-xs text-muted-foreground">{item.label}</span>
                </div>
              ))}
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
