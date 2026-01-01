import { AppHeader } from '@/components/mobile/AppHeader';
import { BannerCarousel } from '@/components/mobile/BannerCarousel';
import { FeatureGrid } from '@/components/mobile/FeatureGrid';
import { NewsList } from '@/components/mobile/NewsList';

export default function HomePage() {
  return (
    <div className="min-h-screen pb-20 bg-background">
      <AppHeader showGreeting />
      
      <main className="space-y-5 pt-2">
        {/* Banner Carousel */}
        <BannerCarousel />

        {/* Feature Grid */}
        <FeatureGrid title="" />

        {/* News List */}
        <NewsList title="Latest Updates" limit={3} />
      </main>
    </div>
  );
}
