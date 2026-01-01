import { useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ExternalLink, RefreshCw } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

export default function WebViewPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const url = searchParams.get('url') || '';
  const title = searchParams.get('title') || 'External Content';
  const [isLoading, setIsLoading] = useState(true);
  const [key, setKey] = useState(0);

  const handleRefresh = () => {
    setKey(prev => prev + 1);
    setIsLoading(true);
  };

  const handleOpenExternal = () => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  if (!url) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4">
        <p className="text-muted-foreground">No URL provided</p>
        <button
          onClick={() => navigate(-1)}
          className="mt-4 text-primary text-sm font-medium"
        >
          Go back
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm border-b border-border px-4 py-3 safe-top">
        <div className="flex items-center justify-between">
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
            <div className="flex-1 min-w-0">
              <h1 className="text-base font-semibold text-foreground truncate">
                {title}
              </h1>
              <p className="text-xs text-muted-foreground truncate max-w-48">
                {url}
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-1">
            <button
              onClick={handleRefresh}
              className={cn(
                'w-9 h-9 rounded-full',
                'flex items-center justify-center',
                'text-muted-foreground hover:text-foreground',
                'transition-colors touch-feedback'
              )}
            >
              <RefreshCw className={cn('w-4 h-4', isLoading && 'animate-spin')} />
            </button>
            <button
              onClick={handleOpenExternal}
              className={cn(
                'w-9 h-9 rounded-full',
                'flex items-center justify-center',
                'text-muted-foreground hover:text-foreground',
                'transition-colors touch-feedback'
              )}
            >
              <ExternalLink className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* WebView Container */}
      <div className="flex-1 relative">
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-background z-10">
            <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        )}
        
        <iframe
          key={key}
          src={url}
          className="w-full h-full border-0"
          onLoad={() => setIsLoading(false)}
          title={title}
          sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
        />
      </div>
    </div>
  );
}
