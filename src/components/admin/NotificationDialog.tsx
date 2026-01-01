import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import type { Notification } from '@/lib/mock-data';
import { format } from 'date-fns';

interface NotificationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  notification?: Notification | null;
  onSave: (notification: Omit<Notification, 'id' | 'isRead'> & { id?: string }) => void;
}

export function NotificationDialog({ open, onOpenChange, notification, onSave }: NotificationDialogProps) {
  const [formData, setFormData] = useState({
    title: '',
    message: '',
    type: 'info' as Notification['type'],
    createdAt: format(new Date(), "yyyy-MM-dd'T'HH:mm"),
    linkType: '' as Notification['linkType'] | '',
    linkTarget: '',
  });

  useEffect(() => {
    if (notification) {
      setFormData({
        title: notification.title,
        message: notification.message,
        type: notification.type,
        createdAt: format(new Date(notification.createdAt), "yyyy-MM-dd'T'HH:mm"),
        linkType: notification.linkType || '',
        linkTarget: notification.linkTarget || '',
      });
    } else {
      setFormData({
        title: '',
        message: '',
        type: 'info',
        createdAt: format(new Date(), "yyyy-MM-dd'T'HH:mm"),
        linkType: '',
        linkTarget: '',
      });
    }
  }, [notification, open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...(notification ? { id: notification.id } : {}),
      title: formData.title,
      message: formData.message,
      type: formData.type,
      createdAt: new Date(formData.createdAt).toISOString(),
      ...(formData.linkType ? { linkType: formData.linkType as Notification['linkType'] } : {}),
      ...(formData.linkTarget ? { linkTarget: formData.linkTarget } : {}),
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{notification ? 'Edit Notification' : 'Create Notification'}</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Title *</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
              placeholder="Notification title"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="message">Message *</Label>
            <Textarea
              id="message"
              value={formData.message}
              onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
              placeholder="Notification message"
              rows={3}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="type">Type</Label>
              <select
                id="type"
                value={formData.type}
                onChange={(e) => setFormData(prev => ({ ...prev, type: e.target.value as Notification['type'] }))}
                className={cn(
                  'w-full h-10 px-3 rounded-md border border-input bg-background',
                  'text-sm focus:outline-none focus:ring-2 focus:ring-ring'
                )}
              >
                <option value="info">Info</option>
                <option value="success">Success</option>
                <option value="warning">Warning</option>
                <option value="alert">Alert</option>
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="createdAt">Date & Time</Label>
              <Input
                id="createdAt"
                type="datetime-local"
                value={formData.createdAt}
                onChange={(e) => setFormData(prev => ({ ...prev, createdAt: e.target.value }))}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="linkType">Link Type (optional)</Label>
              <select
                id="linkType"
                value={formData.linkType}
                onChange={(e) => setFormData(prev => ({ ...prev, linkType: e.target.value as Notification['linkType'] | '' }))}
                className={cn(
                  'w-full h-10 px-3 rounded-md border border-input bg-background',
                  'text-sm focus:outline-none focus:ring-2 focus:ring-ring'
                )}
              >
                <option value="">None</option>
                <option value="internal">Internal Page</option>
                <option value="webview">Webview</option>
                <option value="external">External URL</option>
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="linkTarget">Link Target</Label>
              <Input
                id="linkTarget"
                value={formData.linkTarget}
                onChange={(e) => setFormData(prev => ({ ...prev, linkTarget: e.target.value }))}
                placeholder={formData.linkType === 'internal' ? '/home' : 'https://...'}
                disabled={!formData.linkType}
              />
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">
              {notification ? 'Update' : 'Create'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
