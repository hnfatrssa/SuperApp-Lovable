import { AppHeader } from '@/components/mobile/AppHeader';
import { NewsList } from '@/components/mobile/NewsList';

export default function NewsPage() {
  return (
    <div className="min-h-screen pb-20">
      <AppHeader title="News & Updates" showActions={false} />
      
      <main className="mt-2">
        <NewsList title="All Updates" showViewAll={false} />
      </main>
    </div>
  );
}
