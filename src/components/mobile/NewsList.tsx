import { useNavigate } from 'react-router-dom';
import { ChevronRight, Calendar } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useCMS } from '@/contexts/CMSContext';
import { format } from 'date-fns';

interface NewsListProps {
  title?: string;
  limit?: number;
  showViewAll?: boolean;
}

export function NewsList({ 
  title = "Latest Updates",
  limit,
  showViewAll = true
}: NewsListProps) {
  const navigate = useNavigate();
  const { news } = useCMS();

  const publishedNews = news
    .filter(n => n.status === 'published')
    .sort((a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime());

  const displayedNews = limit ? publishedNews.slice(0, limit) : publishedNews;

  if (publishedNews.length === 0) {
    return (
      <section className="px-4">
        <h2 className="text-base font-semibold text-foreground mb-3">{title}</h2>
        <div className="bg-card rounded-xl p-8 shadow-card text-center">
          <div className="w-12 h-12 rounded-full bg-muted mx-auto mb-3 flex items-center justify-center">
            <Calendar className="w-5 h-5 text-muted-foreground" />
          </div>
          <p className="text-muted-foreground text-sm">No updates available yet</p>
        </div>
      </section>
    );
  }

  return (
    <section className="px-4">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-base font-semibold text-foreground">{title}</h2>
        {showViewAll && publishedNews.length > (limit || 0) && (
          <button
            onClick={() => navigate('/news')}
            className="text-primary text-sm font-medium flex items-center gap-0.5 touch-feedback"
          >
            View all
            <ChevronRight className="w-4 h-4" />
          </button>
        )}
      </div>

      <div className="space-y-3">
        {displayedNews.map((item, index) => (
          <article
            key={item.id}
            onClick={() => navigate(`/news/${item.id}`)}
            className={cn(
              'bg-card rounded-xl p-4 shadow-card',
              'cursor-pointer touch-feedback',
              'animate-fade-in'
            )}
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="flex gap-3">
              <div className="w-20 h-20 rounded-lg bg-muted flex-shrink-0 overflow-hidden">
                {item.coverImage ? (
                  <img 
                    src={item.coverImage} 
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-primary/20 to-primary/5" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-medium text-foreground line-clamp-2 mb-1">
                  {item.title}
                </h3>
                <p className="text-xs text-muted-foreground line-clamp-2 mb-2">
                  {item.summary}
                </p>
                <time className="text-xs text-muted-foreground/70">
                  {format(new Date(item.publishDate), 'MMM d, yyyy')}
                </time>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
