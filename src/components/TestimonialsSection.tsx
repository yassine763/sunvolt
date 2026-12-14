import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { useRef, useState } from 'react';
import { TESTIMONIALS } from '../data/sunvoltData';

export function TestimonialsSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollByCard = (direction: 'prev' | 'next') => {
    const nextIdx =
      direction === 'next'
        ? Math.min(TESTIMONIALS.length - 1, activeIndex + 1)
        : Math.max(0, activeIndex - 1);
    setActiveIndex(nextIdx);
    if (trackRef.current) {
      const cardWidth = trackRef.current.firstElementChild?.getBoundingClientRect().width ?? 360;
      trackRef.current.scrollTo({
        left: nextIdx * (cardWidth + 24),
        behavior: 'smooth',
      });
    }
  };

  return (
    <section id="blog" className="w-full max-w-[1180px] mx-auto px-6 sm:px-10 py-16 sm:py-22">
      {/* Split Header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end">
        <div className="lg:col-span-6">
          <h2 className="font-display text-3xl sm:text-[40px] font-medium tracking-[-0.025em] leading-[1.15] text-slate-950 max-w-md">
            What our
            <br />
            customers are saying
          </h2>
        </div>
        <div className="lg:col-span-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <p className="text-[#5F6B7A] text-[14.5px] leading-[1.65] max-w-[420px]">
            Verified feedback from homeowners and facility leaders who switched to Sunvolt solar
            systems and lowered their annual utility bills.
          </p>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollByCard('prev')}
              disabled={activeIndex === 0}
              aria-label="Previous testimonial"
              className="w-9 h-9 rounded-full border border-slate-200 bg-white text-slate-700 hover:border-[#1070DB] hover:text-[#1070DB] disabled:opacity-40 disabled:pointer-events-none flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard('next')}
              disabled={activeIndex >= TESTIMONIALS.length - 1}
              aria-label="Next testimonial"
              className="w-9 h-9 rounded-full border border-slate-200 bg-white text-slate-700 hover:border-[#1070DB] hover:text-[#1070DB] disabled:opacity-40 disabled:pointer-events-none flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Testimonials Track */}
      <div
        ref={trackRef}
        className="mt-10 sm:mt-12 flex gap-6 overflow-x-auto pb-2 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {TESTIMONIALS.map((item) => (
          <article
            key={item.id}
            className="snap-start shrink-0 w-[86%] sm:w-[46%] lg:w-[37.5%] bg-[#F4F6FA] rounded-[20px] p-7 border border-slate-200/60 flex flex-col justify-between min-h-[272px] transition-colors duration-200 hover:border-slate-300/80"
          >
            <div>
              {/* Top Row: Blue Quote Glyph + Star Rating */}
              <div className="flex items-center justify-between gap-4">
                <svg
                  width="28"
                  height="22"
                  viewBox="0 0 28 22"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M11.6 0.6C5.6 2.8 1.8 7.5 1.8 13.7C1.8 18.2 4.8 21.2 8.7 21.2C11.9 21.2 14.2 18.9 14.2 15.9C14.2 13.1 12.1 10.9 9.3 10.9C8.3 10.9 7.5 11.2 6.8 11.7C7.2 8.2 9.4 5.2 12.9 3.6L11.6 0.6ZM25.4 0.6C19.4 2.8 15.6 7.5 15.6 13.7C15.6 18.2 18.6 21.2 22.5 21.2C25.7 21.2 28 18.9 28 15.9C28 13.1 25.9 10.9 23.1 10.9C22.1 10.9 21.3 11.2 20.6 11.7C21 8.2 23.2 5.2 26.7 3.6L25.4 0.6Z"
                    fill="#1070DB"
                  />
                </svg>

                <div className="flex items-center gap-1.5">
                  <div className="flex items-center gap-0.5 text-amber-400" aria-label={`${item.rating} out of 5 stars`}>
                    {Array.from({ length: item.stars }).map((_, idx) => (
                      <Star key={idx} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="text-xs font-medium text-slate-700 tabular-nums">
                    ({item.rating})
                  </span>
                </div>
              </div>

              {/* Quote Copy */}
              <p className="mt-5 text-[14.5px] leading-[1.65] text-slate-700">{item.quote}</p>
            </div>

            {/* Author Info */}
            <div className="mt-7 flex items-center gap-3">
              <div
                aria-hidden="true"
                className={`w-10 h-10 rounded-full bg-gradient-to-br ${item.avatarBg} text-white text-xs font-semibold flex items-center justify-center shrink-0 shadow-sm`}
              >
                {item.initials}
              </div>
              <div className="min-w-0">
                <p className="font-display text-sm font-semibold text-slate-900 truncate">
                  {item.name}
                </p>
                <p className="text-xs text-[#5F6B7A] truncate">
                  {item.role} · {item.email}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
