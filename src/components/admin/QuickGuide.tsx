import { useState } from 'react';
import { HelpCircle, X, Lightbulb, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface QuickGuideTip {
  title: string;
  description: string;
}

interface QuickGuideProps {
  title?: string;
  tips: QuickGuideTip[];
  className?: string;
}

export function QuickGuide({ title = "Quick Guide", tips, className }: QuickGuideProps) {
  const [isExpanded, setIsExpanded] = useState(true);

  if (!isExpanded) {
    return (
      <button
        onClick={() => setIsExpanded(true)}
        className={cn(
          'flex items-center gap-2 px-4 py-3 rounded-xl',
          'bg-primary/5 border border-primary/10 text-primary',
          'hover:bg-primary/10 transition-colors',
          className
        )}
      >
        <HelpCircle className="w-4 h-4" />
        <span className="text-sm font-medium">Show Guide</span>
      </button>
    );
  }

  return (
    <div className={cn(
      'bg-gradient-to-br from-primary/5 via-primary/5 to-transparent',
      'rounded-xl border border-primary/10 p-5',
      className
    )}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-primary/10">
            <Lightbulb className="w-4 h-4 text-primary" />
          </div>
          <h3 className="font-semibold text-foreground">{title}</h3>
        </div>
        <button
          onClick={() => setIsExpanded(false)}
          className="p-1.5 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="space-y-3">
        {tips.map((tip, index) => (
          <div 
            key={index}
            className="flex items-start gap-3 p-3 rounded-lg bg-background/60 border border-border/50"
          >
            <ChevronRight className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm font-medium text-foreground">{tip.title}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{tip.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
