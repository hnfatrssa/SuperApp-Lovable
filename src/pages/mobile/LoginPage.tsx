import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { Loader2, Eye, EyeOff, ArrowLeft } from 'lucide-react';

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const success = await login(email, password);
      if (success) {
        navigate('/home');
      } else {
        setError('Invalid credentials. Please try again.');
      }
    } catch {
      setError('An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background safe-top safe-bottom max-w-md mx-auto">
      {/* Mobile Header */}
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="flex items-center gap-3 p-4">
          <button
            onClick={() => navigate(-1)}
            className="p-2 -ml-2 rounded-lg hover:bg-muted transition-colors touch-feedback"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-lg font-semibold text-foreground">Sign In</h1>
        </div>
      </header>

      {/* Content */}
      <div className="flex-1 px-4 py-6">
        {/* Logo/Brand */}
        <div className="mb-8 text-center">
          <div className={cn(
            'w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4',
            'bg-gradient-to-br from-primary to-primary/80 text-primary-foreground shadow-lg'
          )}>
            <span className="text-3xl font-bold">S</span>
          </div>
          <h2 className="text-xl font-bold text-foreground">Welcome back</h2>
          <p className="text-sm text-muted-foreground mt-1">Sign in to continue to your account</p>
        </div>

        {/* Login Form */}
        <div className="bg-card rounded-2xl p-5 shadow-card border border-border">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="demo@superapp.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-12 rounded-xl"
                disabled={isLoading}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-sm font-medium">
                Password
              </Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="h-12 rounded-xl pr-12"
                  disabled={isLoading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground touch-feedback"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            {error && (
              <div className="p-3 rounded-xl bg-destructive/10 border border-destructive/20">
                <p className="text-sm text-destructive text-center">{error}</p>
              </div>
            )}

            <Button
              type="submit"
              className="w-full h-12 rounded-xl text-base font-medium"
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
        </div>

        {/* Demo credentials hint */}
        <div className="mt-6 p-4 bg-muted/50 rounded-xl border border-border space-y-1">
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
          <p className="text-xs text-muted-foreground text-center">
            <span className="text-blue-600 font-medium">User:</span> demo@superapp.com / demo123
          </p>
        </div>

        {/* Skip login */}
        <div className="mt-4 text-center">
          <button
            onClick={() => navigate('/home')}
            className="text-sm text-primary font-medium touch-feedback"
          >
            Continue as guest
          </button>
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 text-center safe-bottom">
        <p className="text-xs text-muted-foreground">
          Superapp Shell v0.1
        </p>
      </div>
    </div>
  );
}
