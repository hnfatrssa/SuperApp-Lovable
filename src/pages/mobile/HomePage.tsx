import { AppHeader } from '@/components/mobile/AppHeader';
import { BannerCarousel } from '@/components/mobile/BannerCarousel';
import { FeatureGrid } from '@/components/mobile/FeatureGrid';
import { NewsList } from '@/components/mobile/NewsList';

export default function HomePage() {
  return (
    <div className="min-h-screen pb-20">
      <AppHeader showGreeting />
      
      <main className="space-y-6">
        {/* Banner Carousel */}
        <section>
          <BannerCarousel />
        </section>

        {/* Feature Grid */}
        <FeatureGrid title="Quick Access" />

        {/* News List */}
        <NewsList title="Latest Updates" limit={3} />
      </main>
    </div>
  );
}
