import React, { useState, useEffect } from 'react';
import { BannerPromoItem } from '../types';

interface PromoBannerProps {
  banners: BannerPromoItem[];
  onNavigate?: (path: string) => void;
}

export default function PromoBanner({ banners, onNavigate }: PromoBannerProps) {
  const activeBanners = banners.filter(banner => {
    if (!banner.isActive) return false;
    
    // Date validity check
    const today = new Date().toISOString().split('T')[0];
    if (banner.startDate && today < banner.startDate) return false;
    if (banner.endDate && today > banner.endDate) return false;
    
    return true;
  });

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (activeBanners.length <= 1 || isHovered) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % activeBanners.length);
    }, 6000); // Auto-scroll every 6 seconds

    return () => clearInterval(timer);
  }, [activeBanners.length, isHovered]);

  if (activeBanners.length === 0) return null;

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % activeBanners.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + activeBanners.length) % activeBanners.length);
  };

  const currentBanner = activeBanners[currentIndex];

  const handleCtaClick = (link: string) => {
    if (link.startsWith('#')) {
      const element = document.getElementById(link.substring(1));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      } else {
        onNavigate?.(link);
      }
    } else if (link.startsWith('/')) {
      onNavigate?.(link);
    } else {
      window.open(link, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <section 
      id="promo-banner-section"
      className="relative bg-[#021830] border-b-4 border-gold-500 overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Background Decorative Pattern */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#FFC107_1.5px,transparent_1.5px)] [background-size:24px_24px]"></div>
      
      {/* Container with relative z-index */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 py-8 md:py-12">
        <div className="relative h-[280px] sm:h-[320px] md:h-[380px] lg:h-[420px] rounded-2xl overflow-hidden shadow-2xl border border-white/10">
          
          {/* Active Banner Slides */}
          {activeBanners.map((banner, index) => {
            const isActive = index === currentIndex;
            return (
              <div
                key={banner.id}
                className={`absolute inset-0 w-full h-full transition-all duration-1000 ease-in-out ${
                  isActive ? 'opacity-100 scale-100 z-10' : 'opacity-0 scale-95 pointer-events-none z-0'
                }`}
              >
                {/* Banner Image */}
                <img
                  src={banner.imageUrl || 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=1200'}
                  alt={banner.title}
                  className="absolute inset-0 w-full h-full object-cover"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                
                {/* Visual Premium Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-950/80 to-transparent"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-transparent md:hidden"></div>

                {/* Banner Content Card */}
                <div className="absolute inset-0 flex flex-col justify-center px-6 sm:px-12 md:px-16 lg:px-24 max-w-2xl text-left">
                  {/* Banner Category Badge */}
                  <span className="inline-block self-start bg-gold-500 text-navy-950 text-[10px] md:text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-3 md:mb-4">
                    {banner.category || 'PROMOSI'}
                  </span>
                  
                  {/* Banner Title */}
                  <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-display font-black text-white leading-tight mb-2 md:mb-4 tracking-tight">
                    {banner.title}
                  </h2>
                  
                  {/* Banner Description */}
                  <p className="text-xs sm:text-sm lg:text-base text-slate-300 line-clamp-3 mb-6 font-sans">
                    {banner.description}
                  </p>
                  
                  {/* Call To Action Buttons */}
                  {banner.targetLink && (
                    <div className="flex flex-wrap gap-3">
                      <button
                        onClick={() => handleCtaClick(banner.targetLink)}
                        className="px-5 py-2 sm:px-6 sm:py-3 bg-gold-500 hover:bg-gold-600 text-navy-950 font-bold rounded-lg text-xs sm:text-sm tracking-wide transition-all duration-300 shadow-lg shadow-gold-500/20 active:scale-95"
                      >
                        Info Selengkapnya
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {/* Navigation Arrows for Slider */}
          {activeBanners.length > 1 && (
            <>
              {/* Prev Button */}
              <button
                onClick={handlePrev}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-navy-950/60 hover:bg-gold-500 hover:text-navy-950 text-white flex items-center justify-center transition-all duration-300 border border-white/10 active:scale-90"
                aria-label="Previous Promo"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              
              {/* Next Button */}
              <button
                onClick={handleNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-navy-950/60 hover:bg-gold-500 hover:text-navy-950 text-white flex items-center justify-center transition-all duration-300 border border-white/10 active:scale-90"
                aria-label="Next Promo"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </>
          )}

          {/* Slider Bullet Indicators */}
          {activeBanners.length > 1 && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
              {activeBanners.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === currentIndex ? 'w-6 bg-gold-500' : 'w-2 bg-white/40 hover:bg-white/60'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          )}
          
        </div>
      </div>
    </section>
  );
}
