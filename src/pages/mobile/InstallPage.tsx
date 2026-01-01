import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Download, Share, Check, Smartphone, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export default function InstallPage() {
  const navigate = useNavigate();
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIOS, setIsIOS] = useState(false);

  useEffect(() => {
    // Check if already installed
    if (window.matchMedia('(display-mode: standalone)').matches) {
      setIsInstalled(true);
    }

    // Check if iOS
    const ua = window.navigator.userAgent;
    const iOS = /iPad|iPhone|iPod/.test(ua);
    setIsIOS(iOS);

    // Listen for install prompt
    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
    };
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;

    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    
    if (outcome === 'accepted') {
      setIsInstalled(true);
    }
    setDeferredPrompt(null);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between p-4">
        <button
          onClick={() => navigate(-1)}
          className="p-2 -ml-2 rounded-lg hover:bg-muted transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </header>

      {/* Content */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 pb-12">
        {/* App Icon */}
        <div className="w-24 h-24 rounded-3xl bg-primary flex items-center justify-center mb-6 shadow-lg">
          <span className="text-4xl font-bold text-primary-foreground">S</span>
        </div>

        <h1 className="text-2xl font-bold text-foreground text-center mb-2">
          Install Superapp
        </h1>
        <p className="text-muted-foreground text-center mb-8 max-w-xs">
          Add to your home screen for the best experience
        </p>

        {isInstalled ? (
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center mb-4">
              <Check className="w-8 h-8 text-green-600" />
            </div>
            <p className="text-foreground font-medium mb-2">Already Installed!</p>
            <p className="text-sm text-muted-foreground text-center">
              Open the app from your home screen
            </p>
            <Button 
              onClick={() => navigate('/home')} 
              className="mt-6"
            >
              Continue in Browser
            </Button>
          </div>
        ) : isIOS ? (
          <div className="w-full max-w-sm">
            <div className="bg-card rounded-2xl p-6 shadow-card mb-6">
              <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                <Smartphone className="w-5 h-5" />
                How to Install on iPhone
              </h3>
              <ol className="space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-medium flex-shrink-0">1</span>
                  <span className="text-muted-foreground">
                    Tap the <Share className="w-4 h-4 inline text-foreground" /> Share button in Safari
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-medium flex-shrink-0">2</span>
                  <span className="text-muted-foreground">
                    Scroll down and tap "Add to Home Screen"
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-medium flex-shrink-0">3</span>
                  <span className="text-muted-foreground">
                    Tap "Add" to confirm
                  </span>
                </li>
              </ol>
            </div>
            <Button 
              variant="outline" 
              className="w-full" 
              onClick={() => navigate('/home')}
            >
              Continue in Browser
            </Button>
          </div>
        ) : deferredPrompt ? (
          <div className="w-full max-w-sm space-y-4">
            <Button 
              onClick={handleInstall} 
              className="w-full gap-2"
              size="lg"
            >
              <Download className="w-5 h-5" />
              Install App
            </Button>
            <Button 
              variant="outline" 
              className="w-full" 
              onClick={() => navigate('/home')}
            >
              Continue in Browser
            </Button>
          </div>
        ) : (
          <div className="w-full max-w-sm">
            <div className="bg-card rounded-2xl p-6 shadow-card mb-6">
              <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                <Smartphone className="w-5 h-5" />
                How to Install
              </h3>
              <ol className="space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-medium flex-shrink-0">1</span>
                  <span className="text-muted-foreground">
                    Open browser menu (three dots)
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-medium flex-shrink-0">2</span>
                  <span className="text-muted-foreground">
                    Tap "Install app" or "Add to Home Screen"
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-medium flex-shrink-0">3</span>
                  <span className="text-muted-foreground">
                    Confirm to add to your home screen
                  </span>
                </li>
              </ol>
            </div>
            <Button 
              variant="outline" 
              className="w-full" 
              onClick={() => navigate('/home')}
            >
              Continue in Browser
            </Button>
          </div>
        )}

        {/* Features */}
        <div className="mt-12 grid grid-cols-3 gap-6 text-center">
          <div>
            <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center mx-auto mb-2">
              <Smartphone className="w-5 h-5 text-muted-foreground" />
            </div>
            <p className="text-xs text-muted-foreground">Works Offline</p>
          </div>
          <div>
            <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center mx-auto mb-2">
              <Download className="w-5 h-5 text-muted-foreground" />
            </div>
            <p className="text-xs text-muted-foreground">Fast Loading</p>
          </div>
          <div>
            <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center mx-auto mb-2">
              <Check className="w-5 h-5 text-muted-foreground" />
            </div>
            <p className="text-xs text-muted-foreground">No App Store</p>
          </div>
        </div>
      </main>
    </div>
  );
}
