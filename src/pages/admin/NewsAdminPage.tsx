import { useState } from 'react';
import { Plus, Pencil, Trash2, Eye, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { mockNews, type NewsItem } from '@/lib/mock-data';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { NewsDialog } from '@/components/admin/NewsDialog';

export default function NewsAdminPage() {
  const [news, setNews] = useState<NewsItem[]>(mockNews);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingNews, setEditingNews] = useState<NewsItem | null>(null);

  const toggleStatus = (id: string) => {
    setNews(prev => prev.map(n => 
      n.id === id ? { ...n, status: n.status === 'published' ? 'draft' : 'published' } : n
    ));
  };

  const deleteNews = (id: string) => {
    if (confirm('Are you sure you want to delete this article?')) {
      setNews(prev => prev.filter(n => n.id !== id));
    }
  };

  const handleCreate = () => {
    setEditingNews(null);
    setDialogOpen(true);
  };

  const handleEdit = (item: NewsItem) => {
    setEditingNews(item);
    setDialogOpen(true);
  };

  const handleSave = (newsData: Omit<NewsItem, 'id'> & { id?: string }) => {
    if (newsData.id) {
      setNews(prev => prev.map(n => 
        n.id === newsData.id ? { ...n, ...newsData } as NewsItem : n
      ));
    } else {
      const newNews: NewsItem = {
        ...newsData,
        id: `news-${Date.now()}`,
      };
      setNews(prev => [...prev, newNews]);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">News & Announcements</h1>
          <p className="text-muted-foreground mt-1">
            Manage articles and updates for your app
          </p>
        </div>
        <Button className="gap-2" onClick={handleCreate}>
          <Plus className="w-4 h-4" />
          Create Article
        </Button>
      </div>

      {/* News List */}
      <div className="bg-card rounded-xl border border-border overflow-hidden">
        <div className="divide-y divide-border">
          {news.sort((a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime()).map((item) => (
            <div 
              key={item.id}
              className="p-5 hover:bg-muted/30 transition-colors"
            >
              <div className="flex items-start gap-4">
                {/* Thumbnail */}
                <div className="w-20 h-20 rounded-lg bg-muted flex-shrink-0 flex items-center justify-center overflow-hidden">
                  {item.coverImage ? (
                    <div className="w-full h-full bg-gradient-to-br from-primary/20 to-primary/5" />
                  ) : (
                    <FileText className="w-8 h-8 text-muted-foreground" />
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-semibold text-foreground">{item.title}</h3>
                      <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                        {item.summary}
                      </p>
                    </div>
                    
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleEdit(item)}>
                        <Pencil className="w-4 h-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-8 w-8 text-destructive hover:text-destructive"
                        onClick={() => deleteNews(item.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 mt-3">
                    <button
                      onClick={() => toggleStatus(item.id)}
                      className={cn(
                        'inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium transition-colors',
                        item.status === 'published' 
                          ? 'bg-green-500/10 text-green-600' 
                          : 'bg-yellow-500/10 text-yellow-600'
                      )}
                    >
                      {item.status === 'published' ? 'Published' : 'Draft'}
                    </button>
                    
                    <span className="text-xs text-muted-foreground">
                      {format(new Date(item.publishDate), 'MMM d, yyyy')}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {news.length === 0 && (
          <div className="p-12 text-center">
            <p className="text-muted-foreground">No articles yet. Create your first article.</p>
          </div>
        )}
      </div>

      <NewsDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        news={editingNews}
        onSave={handleSave}
      />
    </div>
  );
}
