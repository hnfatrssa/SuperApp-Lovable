import { useState } from 'react';
import { GripVertical, Save } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { mockNavItems, type NavItem } from '@/lib/mock-data';
import { cn } from '@/lib/utils';

export default function NavigationPage() {
  const [navItems, setNavItems] = useState<NavItem[]>(mockNavItems);
  const [hasChanges, setHasChanges] = useState(false);

  const updateItem = (id: string, field: keyof NavItem, value: string | number) => {
    setNavItems(prev => prev.map(item => 
      item.id === id ? { ...item, [field]: value } : item
    ));
    setHasChanges(true);
  };

  const handleSave = () => {
    // In a real app, this would save to the backend
    setHasChanges(false);
    alert('Navigation saved successfully!');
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
        <Button 
          className="gap-2" 
          onClick={handleSave}
          disabled={!hasChanges}
        >
          <Save className="w-4 h-4" />
          Save Changes
        </Button>
      </div>

      {/* Navigation Items */}
      <div className="bg-card rounded-xl border border-border overflow-hidden">
        <div className="grid grid-cols-12 gap-4 p-4 bg-muted/50 text-sm font-medium text-muted-foreground border-b border-border">
          <div className="col-span-1"></div>
          <div className="col-span-2">Label</div>
          <div className="col-span-2">Icon</div>
          <div className="col-span-2">Destination Type</div>
          <div className="col-span-4">Target</div>
          <div className="col-span-1">Order</div>
        </div>

        <div className="divide-y divide-border">
          {navItems.sort((a, b) => a.order - b.order).map((item) => (
            <div 
              key={item.id}
              className="grid grid-cols-12 gap-4 p-4 items-center"
            >
              <div className="col-span-1">
                <button className="text-muted-foreground hover:text-foreground cursor-grab">
                  <GripVertical className="w-5 h-5" />
                </button>
              </div>
              
              <div className="col-span-2">
                <Input
                  value={item.label}
                  onChange={(e) => updateItem(item.id, 'label', e.target.value)}
                  className="h-9"
                />
              </div>
              
              <div className="col-span-2">
                <Input
                  value={item.icon}
                  onChange={(e) => updateItem(item.id, 'icon', e.target.value)}
                  className="h-9"
                  placeholder="Icon name"
                />
              </div>
              
              <div className="col-span-2">
                <select
                  value={item.destinationType}
                  onChange={(e) => updateItem(item.id, 'destinationType', e.target.value)}
                  className={cn(
                    'w-full h-9 px-3 rounded-md border border-input bg-background',
                    'text-sm focus:outline-none focus:ring-2 focus:ring-ring'
                  )}
                >
                  <option value="internal">Internal</option>
                  <option value="webview">Webview</option>
                </select>
              </div>
              
              <div className="col-span-4">
                <Input
                  value={item.destinationTarget}
                  onChange={(e) => updateItem(item.id, 'destinationTarget', e.target.value)}
                  className="h-9"
                  placeholder="/path or URL"
                />
              </div>
              
              <div className="col-span-1">
                <Input
                  type="number"
                  value={item.order}
                  onChange={(e) => updateItem(item.id, 'order', parseInt(e.target.value))}
                  className="h-9 w-16"
                  min={1}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Preview */}
      <div className="bg-card rounded-xl border border-border p-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">Preview</h2>
        <div className="bg-muted rounded-xl p-4">
          <div className="max-w-md mx-auto bg-background rounded-2xl shadow-lg overflow-hidden">
            <div className="h-8 bg-muted/50" />
            <div className="flex items-center justify-around p-3 border-t border-border">
              {navItems.sort((a, b) => a.order - b.order).map((item) => (
                <div key={item.id} className="flex flex-col items-center">
                  <div className="w-6 h-6 rounded bg-muted mb-1" />
                  <span className="text-xs text-muted-foreground">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
