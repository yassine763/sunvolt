import { Minus, Plus } from 'lucide-react';
import { useState } from 'react';
import { FAQ_ITEMS } from '../data/sunvoltData';

interface FaqSectionProps {
  onContactUs: () => void;
}

export function FaqSection({ onContactUs }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="w-full max-w-[1180px] mx-auto px-6 sm:px-10 py-16 sm:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
        {/* Left Column: FAQ Heading + Hairline + Still Have a Question */}
        <div className="lg:col-span-4 flex flex-col justify-between gap-10">
          <div className="flex items-center gap-5">
            <h2 className="font-display text-3xl sm:text-[38px] font-medium tracking-[-0.025em] text-slate-950 shrink-0">
              FAQ
            </h2>
            <span aria-hidden="true" className="h-px bg-slate-200 flex-1 mt-1" />
          </div>

          <div>
            <h3 className="font-display text-base font-semibold text-slate-900">
              Still have a question?
            </h3>
            <p className="mt-2 text-[13.5px] text-[#5F6B7A] leading-relaxed max-w-[290px]">
              Installation timelines, incentives, or roof sizing—our solar specialists are happy to
              answer directly.
            </p>
            <div className="mt-5">
              <button
                type="button"
                onClick={onContactUs}
                className="inline-flex items-center justify-center bg-[#1070DB] hover:bg-[#0D5EC0] text-white text-[13.5px] font-medium px-6 py-2.5 rounded-full shadow-[0_8px_20px_rgba(16,112,219,0.24)] hover:shadow-[0_10px_24px_rgba(16,112,219,0.34)] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1070DB]"
              >
                Contact Us
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Accordion */}
        <div className="lg:col-span-8 divide-y divide-slate-200 border-b border-slate-200">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="py-5 first:pt-1">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggleItem(item.id)}
                  className="w-full flex items-center justify-between gap-6 text-left cursor-pointer group focus-visible:outline-2 focus-visible:outline-[#1070DB] rounded-md"
                >
                  <span className="font-display text-[15.5px] sm:text-base font-medium text-slate-900 group-hover:text-[#1070DB] transition-colors">
                    {item.question}
                  </span>
                  <span className="w-7 h-7 rounded-full flex items-center justify-center text-slate-600 group-hover:text-[#1070DB] shrink-0 transition-colors">
                    {isOpen ? (
                      <Minus className="w-4 h-4" strokeWidth={2} />
                    ) : (
                      <Plus className="w-4 h-4" strokeWidth={2} />
                    )}
                  </span>
                </button>
                {isOpen && (
                  <p className="mt-3 pr-10 text-[14px] leading-[1.65] text-[#5F6B7A]">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
