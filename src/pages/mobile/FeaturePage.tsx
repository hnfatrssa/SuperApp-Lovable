import { useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Construction } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function FeaturePage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const title = searchParams.get('title') || 'Feature';

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm px-4 py-3 safe-top">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className={cn(
              'w-10 h-10 rounded-full bg-card shadow-card',
              'flex items-center justify-center',
              'text-foreground touch-feedback'
            )}
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-lg font-semibold text-foreground">{title}</h1>
        </div>
      </header>

      {/* Placeholder Content */}
      <main className="flex flex-col items-center justify-center px-4 pt-20">
        <div className={cn(
          'w-20 h-20 rounded-2xl flex items-center justify-center mb-4',
          'bg-primary/10 text-primary'
        )}>
          <Construction className="w-10 h-10" />
        </div>
        
        <h2 className="text-xl font-semibold text-foreground mb-2 text-center">
          {title}
        </h2>
        
        <p className="text-sm text-muted-foreground text-center max-w-xs">
          This feature is a placeholder. In a production app, this would be replaced with actual functionality.
        </p>

        <div className="mt-8 p-4 bg-muted/50 rounded-xl border border-border">
          <p className="text-xs text-muted-foreground text-center">
            Configure this feature through the Admin CMS to set up webview integration or custom content.
          </p>
        </div>
      </main>
    </div>
  );
}
