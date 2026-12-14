import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { HERO_SLIDES, HeroSlide } from '../data/sunvoltData';
import { Navbar, NavSectionId } from './Navbar';
import { SafeImage } from './SafeImage';

interface HeroProps {
  activeNav: NavSectionId;
  onSelectNav: (id: NavSectionId) => void;
  onOpenSignUp: () => void;
  onOpenStartToday: () => void;
  onOpenRecentProject: (slide: HeroSlide) => void;
}

export function Hero({
  activeNav,
  onSelectNav,
  onOpenSignUp,
  onOpenStartToday,
  onOpenRecentProject,
}: HeroProps) {
  const [slideIndex, setSlideIndex] = useState(0);
  const currentSlide = HERO_SLIDES[slideIndex];

  const handlePrev = () => {
    setSlideIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNext = () => {
    setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section id="home" className="w-full">
      <div className="relative w-full min-h-[100svh] overflow-hidden flex flex-col justify-between bg-slate-900">
        {/* Background slides with smooth crossfade */}
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={slide.id}
            aria-hidden={idx !== slideIndex}
            className={`absolute inset-0 transition-opacity duration-500 ease-out ${
              idx === slideIndex ? 'opacity-100 z-0' : 'opacity-0 pointer-events-none z-0'
            }`}
          >
            <SafeImage
              src={slide.image}
              alt={slide.imageAlt}
              fallbackTitle={slide.headline}
              className="w-full h-full object-cover object-center"
            />
          </div>
        ))}

        {/* Measured contrast scrims for WCAG AA legibility over sunlit solar photography */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-10 bg-gradient-to-r from-slate-950/65 via-slate-950/30 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 z-10 bg-gradient-to-b from-slate-950/35 via-transparent to-slate-950/45"
        />

        {/* Top Navbar inside hero */}
        <div className="w-full max-w-[1440px] mx-auto">
          <Navbar
            activeNav={activeNav}
            onSelectNav={onSelectNav}
            onOpenSignUp={onOpenSignUp}
          />
        </div>

        {/* Hero Copy Block */}
        <div className="relative z-20 w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 pt-12 sm:pt-16 pb-8">
          <div className="max-w-[640px]">
            <h1
              className="font-display font-medium text-white tracking-[-0.025em] leading-[1.12]"
              style={{ fontSize: 'clamp(2.25rem, 4.3vw, 3.65rem)' }}
            >
              {currentSlide.headline}
            </h1>
            <p className="mt-4 text-white/90 text-[15px] sm:text-base leading-[1.6] max-w-[440px]">
              {currentSlide.subtitle}
            </p>
            <div className="mt-7">
              <button
                type="button"
                onClick={onOpenStartToday}
                className="inline-flex items-center gap-3.5 bg-white hover:bg-slate-50 text-slate-900 rounded-full pl-5 pr-1.5 py-1.5 text-[13px] sm:text-sm font-medium shadow-md hover:shadow-lg transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer group focus-visible:outline-2 focus-visible:outline-white"
              >
                <span>Start today</span>
                <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#1070DB] text-white flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5">
                  <ArrowRight className="w-4 h-4" strokeWidth={2.2} />
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Hero Controls */}
        <div className="relative z-20 w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 pb-6 sm:pb-8 flex items-end justify-between gap-4">
          {/* Carousel Prev / Next Controls */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous featured project"
              className="w-10 h-10 rounded-full bg-white hover:bg-slate-100 text-slate-900 flex items-center justify-center shadow-md transition-all duration-200 hover:scale-105 cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
            >
              <ChevronLeft className="w-4 h-4" strokeWidth={2.2} />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next featured project"
              className="w-10 h-10 rounded-full bg-white hover:bg-slate-100 text-slate-900 flex items-center justify-center shadow-md transition-all duration-200 hover:scale-105 cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
            >
              <ChevronRight className="w-4 h-4" strokeWidth={2.2} />
            </button>
          </div>

          {/* Frosted Glass Recent Project Preview Card */}
          <div
            onClick={() => onOpenRecentProject(currentSlide)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onOpenRecentProject(currentSlide);
              }
            }}
            aria-label={`Discover our recent project: ${currentSlide.projectTitle}`}
            className="w-[215px] sm:w-[232px] rounded-2xl bg-slate-900/55 hover:bg-slate-900/70 backdrop-blur-md border border-white/20 p-2.5 shadow-xl transition-all duration-200 cursor-pointer group focus-visible:outline-2 focus-visible:outline-white"
          >
            <div className="relative rounded-xl overflow-hidden aspect-[16/10] bg-slate-800">
              <SafeImage
                src={currentSlide.previewImage}
                alt={currentSlide.projectTitle}
                fallbackTitle={currentSlide.projectTitle}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              {/* Subtle slide indicator dots inside preview corner */}
              <div className="absolute top-2 right-2 flex items-center gap-1 bg-slate-950/35 backdrop-blur-sm rounded-full px-1.5 py-1">
                {HERO_SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    aria-label={`Switch to slide ${idx + 1}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSlideIndex(idx);
                    }}
                    className={`w-1.5 h-1.5 rounded-full transition-all cursor-pointer ${
                      idx === slideIndex ? 'bg-white w-3' : 'bg-white/50 hover:bg-white/80'
                    }`}
                  />
                ))}
              </div>
            </div>
            <div className="mt-2.5 px-1 pb-0.5 flex items-center justify-between gap-2">
              <span className="w-7 h-7 rounded-full border border-white/35 bg-white/10 text-white flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2} />
              </span>
              <span className="text-[11.5px] font-medium text-white/95 leading-[1.3] text-right">
                Discover Our
                <br />
                Recent Project
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
