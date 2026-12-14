import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { MISSION_DETAILS } from '../data/sunvoltData';
import { SafeImage } from './SafeImage';

export function MissionSection() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleRow = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="about" className="w-full max-w-[1180px] mx-auto px-6 sm:px-10 py-14 sm:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        {/* Left Content & Interactive Link Rows */}
        <div className="lg:col-span-6">
          <h2 className="font-display text-3xl sm:text-[40px] font-medium tracking-[-0.025em] leading-[1.15] text-slate-950 max-w-md">
            Switch to solar for a greener future
          </h2>
          <p className="mt-4 text-[#5F6B7A] text-[14.5px] sm:text-[15px] leading-[1.65] max-w-[400px]">
            Reduces electricity bills and offers long-term savings with low maintenance costs.
          </p>

          <div className="mt-8 border-t border-slate-200/80 divide-y divide-slate-200/80">
            {MISSION_DETAILS.map((item) => {
              const isOpen = expandedId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleRow(item.id)}
                    className="w-full py-4 flex items-center justify-between gap-4 text-left group cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1070DB] rounded-md"
                  >
                    <span className="font-display text-[15px] font-medium text-slate-900 group-hover:text-[#1070DB] transition-colors">
                      {item.title}
                    </span>
                    <ArrowUpRight
                      className={`w-4 h-4 text-[#1070DB] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-90' : 'group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
                      }`}
                      strokeWidth={2}
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-4 pr-6 text-sm text-[#5F6B7A] leading-relaxed">
                      <p>{item.summary}</p>
                      <p className="mt-1.5 text-xs font-medium text-[#1070DB] tabular-nums">
                        {item.metric}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Image */}
        <div className="lg:col-span-6">
          <div className="rounded-[20px] overflow-hidden aspect-[4/3.15] bg-slate-100">
            <SafeImage
              src="/src/assets/images/engineers_overlooking_turbines_1797164515399.jpg"
              alt="Clean energy engineers overlooking wind turbines under a blue sky"
              fallbackTitle="Switch to Solar"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
