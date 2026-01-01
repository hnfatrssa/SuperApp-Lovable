import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Loader2, Shield } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function AdminLoginPage() {
  const navigate = useNavigate();
  const { adminLogin } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const getDefaultRoute = (email: string): string => {
    if (email === 'banner@superapp.com') return '/admin/banners';
    if (email === 'features@superapp.com') return '/admin/features';
    return '/admin';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const success = await adminLogin(email, password);
      if (success) {
        navigate(getDefaultRoute(email));
      } else {
        setError('Invalid admin credentials');
      }
    } catch {
      setError('An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/30 p-4">
      <div className="w-full max-w-md">
        {/* Card */}
        <div className="bg-card rounded-2xl shadow-lg p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className={cn(
              'w-14 h-14 rounded-xl mx-auto mb-4',
              'bg-primary text-primary-foreground',
              'flex items-center justify-center'
            )}>
              <Shield className="w-7 h-7" />
            </div>
            <h1 className="text-2xl font-bold text-foreground">Admin Portal</h1>
            <p className="text-muted-foreground mt-1">Sign in to manage your app</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="admin@superapp.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-11"
                disabled={isLoading}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="h-11"
                disabled={isLoading}
              />
            </div>

            {error && (
              <p className="text-sm text-destructive text-center">{error}</p>
            )}

            <Button
              type="submit"
              className="w-full h-11"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Signing in...
                </>
              ) : (
                'Sign In'
              )}
            </Button>
          </form>

          {/* Credentials hint */}
          <div className="mt-6 p-4 bg-muted rounded-lg space-y-1">
            <p className="text-xs text-muted-foreground text-center font-semibold">Demo Credentials</p>
            <p className="text-xs text-muted-foreground text-center">
              <span className="text-primary font-medium">Super Admin:</span> admin@superapp.com / admin123
            </p>
            <p className="text-xs text-muted-foreground text-center">
              <span className="text-amber-600 font-medium">Banner & News:</span> banner@superapp.com / banner123
            </p>
            <p className="text-xs text-muted-foreground text-center">
              <span className="text-emerald-600 font-medium">Features & Nav:</span> features@superapp.com / features123
            </p>
          </div>
        </div>

        {/* Back to app link */}
        <div className="text-center mt-6">
          <button
            onClick={() => navigate('/login')}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            ← Back to mobile app
          </button>
        </div>
      </div>
    </div>
  );
}
