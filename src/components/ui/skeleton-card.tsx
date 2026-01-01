import { cn } from '@/lib/utils';

interface SkeletonCardProps {
  className?: string;
  variant?: 'banner' | 'feature' | 'news' | 'profile';
}

export function SkeletonCard({ className, variant = 'news' }: SkeletonCardProps) {
  if (variant === 'banner') {
    return (
      <div className={cn('mx-4 h-44 rounded-xl skeleton-pulse', className)} />
    );
  }

  if (variant === 'feature') {
    return (
      <div className={cn(
        'flex flex-col items-center p-4 rounded-xl bg-card shadow-card',
        className
      )}>
        <div className="w-11 h-11 rounded-xl skeleton-pulse mb-2" />
        <div className="w-12 h-3 rounded skeleton-pulse" />
      </div>
    );
  }

  if (variant === 'profile') {
    return (
      <div className={cn('bg-card rounded-xl p-6 shadow-card', className)}>
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full skeleton-pulse" />
          <div className="flex-1 space-y-2">
            <div className="h-4 w-32 rounded skeleton-pulse" />
            <div className="h-3 w-48 rounded skeleton-pulse" />
          </div>
        </div>
      </div>
    );
  }

  // Default: news variant
  return (
    <div className={cn('bg-card rounded-xl p-4 shadow-card', className)}>
      <div className="flex gap-3">
        <div className="w-16 h-16 rounded-lg skeleton-pulse flex-shrink-0" />
        <div className="flex-1 space-y-2">
          <div className="h-4 w-3/4 rounded skeleton-pulse" />
          <div className="h-3 w-full rounded skeleton-pulse" />
          <div className="h-3 w-1/4 rounded skeleton-pulse" />
        </div>
      </div>
    </div>
  );
}

export function FeatureGridSkeleton() {
  return (
    <div className="px-4">
      <div className="h-5 w-24 rounded skeleton-pulse mb-3" />
      <div className="grid grid-cols-3 gap-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <SkeletonCard key={i} variant="feature" />
        ))}
      </div>
    </div>
  );
}

export function NewsListSkeleton() {
  return (
    <div className="px-4 space-y-3">
      <div className="h-5 w-28 rounded skeleton-pulse" />
      {Array.from({ length: 3 }).map((_, i) => (
        <SkeletonCard key={i} variant="news" />
      ))}
    </div>
  );
}
