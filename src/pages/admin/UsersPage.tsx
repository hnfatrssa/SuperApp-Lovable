import { useState } from 'react';
import { Plus, Pencil, Trash2, Shield, Image, Grid3X3, Newspaper, Navigation, Users as UsersIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { QuickGuide } from '@/components/admin/QuickGuide';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';

// Role definitions
const roles = [
  {
    id: 'super_admin',
    name: 'Super Admin',
    description: 'Full access to all features',
    permissions: ['banners', 'news', 'features', 'navigation', 'users'],
    color: 'text-red-600 bg-red-500/10',
    icon: Shield,
  },
  {
    id: 'banner_news_admin',
    name: 'Banner & News Admin',
    description: 'Manage banners and news articles',
    permissions: ['banners', 'news'],
    color: 'text-blue-600 bg-blue-500/10',
    icon: Image,
  },
  {
    id: 'features_nav_admin',
    name: 'Features & Nav Admin',
    description: 'Manage features and navigation',
    permissions: ['features', 'navigation'],
    color: 'text-green-600 bg-green-500/10',
    icon: Grid3X3,
  },
];

const permissionLabels: Record<string, string> = {
  banners: 'Banners',
  news: 'News',
  features: 'Features',
  navigation: 'Navigation',
  users: 'Users',
};

interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: string;
  joinedAt: string;
  isCurrentUser?: boolean;
}

const initialUsers: AdminUser[] = [
  {
    id: 'user-1',
    name: 'Super Admin',
    email: 'admin@superapp.com',
    role: 'super_admin',
    joinedAt: '2026-01-01',
    isCurrentUser: true,
  },
  {
    id: 'user-2',
    name: 'Features & Nav Admin',
    email: 'features@superapp.com',
    role: 'features_nav_admin',
    joinedAt: '2026-01-01',
  },
  {
    id: 'user-3',
    name: 'Banner & News Admin',
    email: 'banner@superapp.com',
    role: 'banner_news_admin',
    joinedAt: '2026-01-01',
  },
];

const usersTips = [
  {
    title: "Role-based access",
    description: "Assign roles to control what each admin user can manage in the CMS."
  },
  {
    title: "Super Admin",
    description: "Has full access to all CMS features including user management."
  },
  {
    title: "Limited roles",
    description: "Banner & News Admin and Features & Nav Admin have restricted access."
  },
];

export default function UsersPage() {
  const [users, setUsers] = useState<AdminUser[]>(initialUsers);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<AdminUser | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'banner_news_admin',
  });

  const handleCreate = () => {
    setEditingUser(null);
    setFormData({ name: '', email: '', role: 'banner_news_admin' });
    setDialogOpen(true);
  };

  const handleEdit = (user: AdminUser) => {
    setEditingUser(user);
    setFormData({ name: user.name, email: user.email, role: user.role });
    setDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    const user = users.find(u => u.id === id);
    if (user?.isCurrentUser) {
      alert("You cannot delete your own account.");
      return;
    }
    if (confirm('Are you sure you want to delete this admin user?')) {
      setUsers(users.filter(u => u.id !== id));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingUser) {
      setUsers(users.map(u => 
        u.id === editingUser.id 
          ? { ...u, ...formData }
          : u
      ));
    } else {
      const newUser: AdminUser = {
        id: `user-${Date.now()}`,
        ...formData,
        joinedAt: new Date().toISOString().split('T')[0],
      };
      setUsers([...users, newUser]);
    }
    setDialogOpen(false);
  };

  const getRoleInfo = (roleId: string) => {
    return roles.find(r => r.id === roleId) || roles[0];
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">User Management</h1>
          <p className="text-muted-foreground mt-1">
            Manage admin users and their roles
          </p>
        </div>
        <Button className="gap-2" onClick={handleCreate}>
          <Plus className="w-4 h-4" />
          Add Admin User
        </Button>
      </div>

      {/* Quick Guide */}
      <QuickGuide title="Users Guide" tips={usersTips} />

      {/* Role Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {roles.map((role) => {
          const RoleIcon = role.icon;
          return (
            <div key={role.id} className="bg-card rounded-xl border border-border p-5">
              <div className="flex items-start gap-3">
                <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center', role.color)}>
                  <RoleIcon className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground">{role.name}</h3>
                  <p className="text-sm text-muted-foreground">{role.description}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5 mt-3">
                {role.permissions.map((perm) => (
                  <span key={perm} className="px-2 py-0.5 text-xs bg-muted rounded-md text-muted-foreground">
                    {permissionLabels[perm]}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Users List */}
      <div className="space-y-3">
        {users.map((user) => {
          const roleInfo = getRoleInfo(user.role);
          const RoleIcon = roleInfo.icon;
          
          return (
            <div 
              key={user.id}
              className={cn(
                'bg-card rounded-xl border p-5 flex items-center gap-4',
                user.isCurrentUser ? 'border-primary/50 ring-1 ring-primary/20' : 'border-border'
              )}
            >
              <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center', roleInfo.color)}>
                <RoleIcon className="w-5 h-5" />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-foreground">{user.name}</h3>
                  {user.isCurrentUser && (
                    <span className="px-1.5 py-0.5 text-xs bg-muted rounded text-muted-foreground">You</span>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">{user.email}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className={cn('px-2 py-0.5 text-xs rounded-md font-medium', roleInfo.color)}>
                    {roleInfo.name}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    Joined {new Date(user.joinedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </span>
                </div>
              </div>
              
              <div className="flex items-center gap-1">
                <Button variant="ghost" size="icon" className="h-9 w-9" onClick={() => handleEdit(user)}>
                  <Pencil className="w-4 h-4" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="h-9 w-9 text-destructive hover:text-destructive"
                  onClick={() => handleDelete(user.id)}
                  disabled={user.isCurrentUser}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add/Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{editingUser ? 'Edit Admin User' : 'Add Admin User'}</DialogTitle>
          </DialogHeader>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Name *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                placeholder="Admin name"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email *</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                placeholder="admin@example.com"
                required
              />
            </div>

            <div className="space-y-2">
              <Label>Role *</Label>
              <div className="space-y-2">
                {roles.map((role) => {
                  const RoleIcon = role.icon;
                  return (
                    <label
                      key={role.id}
                      className={cn(
                        'flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors',
                        formData.role === role.id 
                          ? 'border-primary bg-primary/5' 
                          : 'border-border hover:bg-muted/50'
                      )}
                    >
                      <input
                        type="radio"
                        name="role"
                        value={role.id}
                        checked={formData.role === role.id}
                        onChange={(e) => setFormData(prev => ({ ...prev, role: e.target.value }))}
                        className="sr-only"
                      />
                      <div className={cn('w-8 h-8 rounded-lg flex items-center justify-center', role.color)}>
                        <RoleIcon className="w-4 h-4" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-foreground text-sm">{role.name}</p>
                        <p className="text-xs text-muted-foreground">{role.description}</p>
                      </div>
                      {formData.role === role.id && (
                        <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                          <div className="w-2 h-2 rounded-full bg-white" />
                        </div>
                      )}
                    </label>
                  );
                })}
              </div>
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">
                {editingUser ? 'Update' : 'Add User'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
