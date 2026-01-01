import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { mockBanners, type Banner } from '@/lib/mock-data';

interface BannerCarouselProps {
  banners?: Banner[];
  autoPlayInterval?: number;
}

export function BannerCarousel({ 
  banners = mockBanners, 
  autoPlayInterval = 5000 
}: BannerCarouselProps) {
  const navigate = useNavigate();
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
          {activeBanners.map((banner) => (
            <div
              key={banner.id}
              className="w-full flex-shrink-0 cursor-pointer touch-feedback"
              onClick={() => handleBannerClick(banner)}
            >
              <div className="relative aspect-[16/7] overflow-hidden bg-gradient-to-r from-[hsl(280,70%,65%)] to-[hsl(320,70%,60%)] rounded-2xl">
                {/* Decorative circles */}
                <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/10" />
                <div className="absolute top-10 right-20 w-20 h-20 rounded-full bg-white/5" />
                
                <div className="absolute inset-0 p-5 flex flex-col justify-center">
                  <h3 className="text-xl font-bold text-white mb-1 max-w-[60%] leading-tight">{banner.title}</h3>
                  {banner.subtitle && (
                    <p className="text-sm text-white/90 max-w-[55%]">{banner.subtitle}</p>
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
