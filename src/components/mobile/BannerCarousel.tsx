import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { mockBanners, type Banner } from '@/lib/mock-data';

interface BannerCarouselProps {
  banners?: Banner[];
}

export function BannerCarousel({ banners = mockBanners }: BannerCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const navigate = useNavigate();

  const activeBanners = banners.filter(b => b.isActive).sort((a, b) => a.order - b.order);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % activeBanners.length);
  }, [activeBanners.length]);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + activeBanners.length) % activeBanners.length);
  }, [activeBanners.length]);

  useEffect(() => {
    if (activeBanners.length <= 1) return;
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [activeBanners.length, nextSlide]);

  const handleBannerClick = (banner: Banner) => {
    if (banner.linkType === 'external') {
      window.open(banner.linkTarget, '_blank');
    } else if (banner.linkType === 'webview') {
      navigate(`/webview?url=${encodeURIComponent(banner.linkTarget)}`);
    } else {
      navigate(banner.linkTarget);
    }
  };

  if (activeBanners.length === 0) {
    return (
      <div className="mx-4 h-44 rounded-xl bg-muted flex items-center justify-center">
        <p className="text-muted-foreground text-sm">No banners available</p>
      </div>
    );
  }

  return (
    <div className="relative mx-4">
      <div className="relative overflow-hidden rounded-xl">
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
              <div className="relative h-44 bg-gradient-to-br from-primary/20 to-primary/5 rounded-xl overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent" />
                </div>
                
                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-end p-5">
                  <h3 className="text-foreground font-semibold text-lg leading-tight mb-1">
                    {banner.title}
                  </h3>
                  {banner.subtitle && (
                    <p className="text-muted-foreground text-sm">
                      {banner.subtitle}
                    </p>
                  )}
                </div>

                {/* Decorative Elements */}
                <div className="absolute top-4 right-4 w-20 h-20 rounded-full bg-primary/10" />
                <div className="absolute top-8 right-8 w-12 h-12 rounded-full bg-primary/20" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Buttons */}
      {activeBanners.length > 1 && (
        <>
          <button
            onClick={(e) => { e.stopPropagation(); prevSlide(); }}
            className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-card/80 backdrop-blur flex items-center justify-center shadow-md opacity-0 hover:opacity-100 transition-opacity"
            aria-label="Previous banner"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); nextSlide(); }}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-card/80 backdrop-blur flex items-center justify-center shadow-md opacity-0 hover:opacity-100 transition-opacity"
            aria-label="Next banner"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </>
      )}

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
                  : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
              )}
              aria-label={`Go to banner ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
