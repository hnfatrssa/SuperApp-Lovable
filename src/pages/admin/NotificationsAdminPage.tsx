import { useState } from 'react';
import { Plus, Pencil, Trash2, Bell } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCMS } from '@/contexts/CMSContext';
import type { Notification } from '@/lib/mock-data';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { NotificationDialog } from '@/components/admin/NotificationDialog';
import { QuickGuide } from '@/components/admin/QuickGuide';

const typeColors = {
  info: 'bg-blue-500/10 text-blue-600',
  warning: 'bg-yellow-500/10 text-yellow-600',
  success: 'bg-green-500/10 text-green-600',
  alert: 'bg-red-500/10 text-red-600',
};

const notificationTips = [
  {
    title: "Notification types",
    description: "Use Info for updates, Warning for important notices, Success for confirmations, Alert for urgent matters."
  },
  {
    title: "Add links",
    description: "Link notifications to specific pages so users can take action directly."
  },
  {
    title: "Shown to logged-in users",
    description: "Notifications are only visible to authenticated users in the mobile app."
  },
];

export default function NotificationsAdminPage() {
  const { notifications, updateNotification, deleteNotification: removeNotification, addNotification } = useCMS();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingNotification, setEditingNotification] = useState<Notification | null>(null);

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this notification?')) {
      removeNotification(id);
    }
  };

  const handleCreate = () => {
    setEditingNotification(null);
    setDialogOpen(true);
  };

  const handleEdit = (notification: Notification) => {
    setEditingNotification(notification);
    setDialogOpen(true);
  };

  const handleSave = (notificationData: Omit<Notification, 'id'> & { id?: string }) => {
    if (notificationData.id) {
      updateNotification(notificationData.id, notificationData);
    } else {
      addNotification({ ...notificationData, isRead: false } as Omit<Notification, 'id'>);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Notifications</h1>
          <p className="text-muted-foreground mt-1">
            Manage push notifications for your app users
          </p>
        </div>
        <Button className="gap-2" onClick={handleCreate}>
          <Plus className="w-4 h-4" />
          Create Notification
        </Button>
      </div>

      {/* Quick Guide */}
      <QuickGuide title="Notifications Guide" tips={notificationTips} />

      {/* Notifications List */}
      <div className="bg-card rounded-xl border border-border overflow-hidden">
        <div className="divide-y divide-border">
          {[...notifications]
            .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
            .map((notification) => (
              <div 
                key={notification.id}
                className="p-5 hover:bg-muted/30 transition-colors"
              >
                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div className={cn(
                    'w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0',
                    typeColors[notification.type]
                  )}>
                    <Bell className="w-5 h-5" />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-semibold text-foreground">{notification.title}</h3>
                        <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                          {notification.message}
                        </p>
                      </div>
                      
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleEdit(notification)}>
                          <Pencil className="w-4 h-4" />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-8 w-8 text-destructive hover:text-destructive"
                          onClick={() => handleDelete(notification.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 mt-3">
                      <span className={cn(
                        'inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium capitalize',
                        typeColors[notification.type]
                      )}>
                        {notification.type}
                      </span>
                      
                      {notification.linkTarget && (
                        <span className="text-xs text-muted-foreground">
                          Links to: {notification.linkTarget}
                        </span>
                      )}
                      
                      <span className="text-xs text-muted-foreground ml-auto">
                        {format(new Date(notification.createdAt), 'MMM d, yyyy HH:mm')}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
        </div>

        {notifications.length === 0 && (
          <div className="p-12 text-center">
            <Bell className="w-12 h-12 text-muted-foreground/50 mx-auto mb-3" />
            <p className="text-muted-foreground">No notifications yet. Create your first notification.</p>
          </div>
        )}
      </div>

      <NotificationDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        notification={editingNotification}
        onSave={handleSave}
      />
    </div>
  );
}
