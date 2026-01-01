import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { useCMS } from '@/contexts/CMSContext';
import type { Banner } from '@/lib/mock-data';

interface BannerCarouselProps {
  autoPlayInterval?: number;
}

export function BannerCarousel({ 
  autoPlayInterval = 5000 
}: BannerCarouselProps) {
  const navigate = useNavigate();
  const { banners } = useCMS();
  const [currentIndex, setCurrentIndex] = useState(0);

  const activeBanners = banners.filter(b => b.isActive).sort((a, b) => a.order - b.order);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % activeBanners.length);
  }, [activeBanners.length]);

  useEffect(() => {
    if (activeBanners.length <= 1) return;
    
    const interval = setInterval(nextSlide, autoPlayInterval);
    return () => clearInterval(interval);
  }, [activeBanners.length, autoPlayInterval, nextSlide]);

  const handleBannerClick = (banner: Banner) => {
    if (banner.linkType === 'external') {
      window.open(banner.linkTarget, '_blank');
    } else if (banner.linkType === 'webview') {
      navigate(`/webview?url=${encodeURIComponent(banner.linkTarget)}&title=${encodeURIComponent(banner.title)}`);
    } else {
      navigate(`/news/${banner.linkTarget}`);
    }
  };

  if (activeBanners.length === 0) {
    return null;
  }

  return (
    <div className="px-4">
      <div className="relative overflow-hidden rounded-2xl">
        <div 
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {activeBanners.map((banner, index) => (
            <div
              key={banner.id}
              className="w-full flex-shrink-0 cursor-pointer touch-feedback"
              onClick={() => handleBannerClick(banner)}
            >
              <div className="relative aspect-[16/8] overflow-hidden rounded-2xl">
                <img 
                  src={banner.imageUrl && banner.imageUrl !== '/placeholder.svg' 
                    ? banner.imageUrl 
                    : `https://images.unsplash.com/photo-${index === 0 ? '1497366216548-37526070297c' : index === 1 ? '1497366811353-6870744d04b2' : '1497215842964-222b430dc094'}?w=800&h=400&fit=crop`
                  }
                  alt={banner.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                <div className="absolute inset-0 p-5 flex flex-col justify-end">
                  <h3 className="text-lg font-bold text-white mb-0.5 leading-tight">{banner.title}</h3>
                  {banner.subtitle && (
                    <p className="text-sm text-white/80">{banner.subtitle}</p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Dots Indicator */}
      {activeBanners.length > 1 && (
        <div className="flex justify-center gap-1.5 mt-3">
          {activeBanners.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={cn(
                'w-2 h-2 rounded-full transition-all duration-300',
                index === currentIndex 
                  ? 'bg-primary w-5' 
                  : 'bg-muted-foreground/30'
              )}
            />
          ))}
        </div>
      )}
    </div>
  );
}
