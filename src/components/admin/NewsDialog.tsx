import { useState, useEffect, useRef } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import type { NewsItem } from '@/lib/mock-data';
import { format } from 'date-fns';
import { Upload, X, ImageIcon } from 'lucide-react';
import { RichTextEditor } from './RichTextEditor';

interface NewsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  news?: NewsItem | null;
  onSave: (news: Omit<NewsItem, 'id'> & { id?: string }) => void;
}

export function NewsDialog({ open, onOpenChange, news, onSave }: NewsDialogProps) {
  const coverInputRef = useRef<HTMLInputElement>(null);
  const [formData, setFormData] = useState({
    title: '',
    summary: '',
    content: '',
    coverImage: '',
    publishDate: format(new Date(), 'yyyy-MM-dd'),
    status: 'draft' as NewsItem['status'],
  });

  useEffect(() => {
    if (news) {
      setFormData({
        title: news.title,
        summary: news.summary,
        content: news.content,
        coverImage: news.coverImage || '',
        publishDate: news.publishDate,
        status: news.status,
      });
    } else {
      setFormData({
        title: '',
        summary: '',
        content: '',
        coverImage: '',
        publishDate: format(new Date(), 'yyyy-MM-dd'),
        status: 'draft',
      });
    }
  }, [news, open]);

  const handleCoverUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file size (max 2MB)
      if (file.size > 2 * 1024 * 1024) {
        alert('Cover image must be less than 2MB');
        return;
      }
      // Validate file type
      if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
        alert('Only JPG, PNG, or WebP images are allowed');
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, coverImage: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const clearCoverImage = () => {
    setFormData(prev => ({ ...prev, coverImage: '' }));
    if (coverInputRef.current) {
      coverInputRef.current.value = '';
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...(news ? { id: news.id } : {}),
      ...formData,
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{news ? 'Edit Article' : 'Create Article'}</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Title *</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
              placeholder="Article title"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="summary">Summary *</Label>
            <Textarea
              id="summary"
              value={formData.summary}
              onChange={(e) => setFormData(prev => ({ ...prev, summary: e.target.value }))}
              placeholder="Brief summary for listing"
              rows={2}
              required
            />
          </div>

          {/* Cover Image Upload */}
          <div className="space-y-2">
            <Label>Cover Image</Label>
            {formData.coverImage && formData.coverImage !== '/placeholder.svg' ? (
              <div className="relative">
                <div className="relative w-full h-48 rounded-lg border border-border overflow-hidden bg-muted">
                  <img
                    src={formData.coverImage}
                    alt="Cover preview"
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={clearCoverImage}
                    className="absolute top-2 right-2 w-8 h-8 bg-destructive text-destructive-foreground rounded-full flex items-center justify-center hover:bg-destructive/90 shadow-md"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => coverInputRef.current?.click()}
                  className="mt-2 text-sm text-primary hover:underline"
                >
                  Change image
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => coverInputRef.current?.click()}
                className={cn(
                  'w-full h-40 rounded-lg border-2 border-dashed border-border',
                  'flex flex-col items-center justify-center gap-2',
                  'text-muted-foreground hover:border-primary/50 hover:bg-muted/50 transition-colors'
                )}
              >
                <ImageIcon className="w-8 h-8" />
                <span className="text-sm font-medium">Click to upload cover image</span>
                <span className="text-xs text-muted-foreground">
                  JPG, PNG, or WebP • Max 2MB • Recommended: 1200×630px
                </span>
              </button>
            )}
            <input
              ref={coverInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleCoverUpload}
              className="hidden"
            />
          </div>

          {/* Rich Text Content Editor */}
          <div className="space-y-2">
            <Label>Content *</Label>
            <RichTextEditor
              content={formData.content}
              onChange={(content) => setFormData(prev => ({ ...prev, content }))}
              placeholder="Write your article content..."
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="publishDate">Publish Date</Label>
              <Input
                id="publishDate"
                type="date"
                value={formData.publishDate}
                onChange={(e) => setFormData(prev => ({ ...prev, publishDate: e.target.value }))}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="status">Status</Label>
              <select
                id="status"
                value={formData.status}
                onChange={(e) => setFormData(prev => ({ ...prev, status: e.target.value as NewsItem['status'] }))}
                className={cn(
                  'w-full h-10 px-3 rounded-md border border-input bg-background',
                  'text-sm focus:outline-none focus:ring-2 focus:ring-ring'
                )}
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">
              {news ? 'Update' : 'Create'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
