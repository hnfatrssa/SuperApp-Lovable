import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, Share2 } from 'lucide-react';
import { mockNews } from '@/lib/mock-data';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

export default function NewsDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const newsItem = mockNews.find(n => n.id === id);

  if (!newsItem) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4">
        <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
          <Calendar className="w-6 h-6 text-muted-foreground" />
        </div>
        <h2 className="text-lg font-semibold text-foreground mb-2">Not Found</h2>
        <p className="text-sm text-muted-foreground text-center mb-4">
          This article doesn't exist or has been removed.
        </p>
        <button
          onClick={() => navigate(-1)}
          className="text-primary text-sm font-medium"
        >
          Go back
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm px-4 py-3 safe-top">
        <div className="flex items-center justify-between">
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
          
          <button
            className={cn(
              'w-10 h-10 rounded-full bg-card shadow-card',
              'flex items-center justify-center',
              'text-muted-foreground hover:text-foreground',
              'transition-colors touch-feedback'
            )}
          >
            <Share2 className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Cover Image */}
      {newsItem.coverImage && (
        <div className="mx-4 h-48 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 overflow-hidden mb-4">
          {/* Decorative elements */}
          <div className="absolute top-4 right-4 w-24 h-24 rounded-full bg-primary/10" />
          <div className="absolute top-8 right-8 w-16 h-16 rounded-full bg-primary/20" />
        </div>
      )}

      {/* Content */}
      <article className="px-4">
        <header className="mb-4">
          <h1 className="text-2xl font-bold text-foreground mb-2">
            {newsItem.title}
          </h1>
          <time className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <Calendar className="w-4 h-4" />
            {format(new Date(newsItem.publishDate), 'MMMM d, yyyy')}
          </time>
        </header>

        <div className="prose prose-sm max-w-none">
          <p className="text-muted-foreground leading-relaxed mb-4">
            {newsItem.summary}
          </p>
          
          {/* Render markdown content as simple paragraphs for now */}
          <div className="text-foreground space-y-4">
            {newsItem.content.split('\n').filter(line => line.trim()).map((line, i) => {
              if (line.startsWith('# ')) {
                return <h2 key={i} className="text-xl font-bold mt-6">{line.slice(2)}</h2>;
              }
              if (line.startsWith('## ')) {
                return <h3 key={i} className="text-lg font-semibold mt-4">{line.slice(3)}</h3>;
              }
              if (line.startsWith('- ')) {
                return <li key={i} className="ml-4 text-muted-foreground">{line.slice(2)}</li>;
              }
              if (line.startsWith('**') && line.endsWith('**')) {
                return <p key={i} className="font-semibold">{line.slice(2, -2)}</p>;
              }
              return <p key={i} className="text-muted-foreground">{line}</p>;
            })}
          </div>
        </div>
      </article>
    </div>
  );
}
