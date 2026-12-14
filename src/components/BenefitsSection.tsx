import { ReceiptText, SunMedium } from 'lucide-react';
import { SafeImage } from './SafeImage';

interface BenefitsSectionProps {
  onExploreMore: () => void;
}

export function BenefitsSection({ onExploreMore }: BenefitsSectionProps) {
  return (
    <section id="benefits" className="w-full max-w-[1180px] mx-auto px-6 sm:px-10 py-14 sm:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        {/* Left Image */}
        <div className="lg:col-span-6">
          <div className="rounded-[20px] overflow-hidden aspect-[4/3.65] bg-slate-100">
            <SafeImage
              src="/src/assets/images/benefits_engineers_field_1797164516094.jpg"
              alt="Two solar energy engineers reviewing field data in front of wind turbines"
              fallbackTitle="Benefits of Renewable Energy"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>

        {/* Right Content */}
        <div className="lg:col-span-6 lg:pl-2">
          <h2 className="font-display text-3xl sm:text-[40px] font-medium tracking-[-0.025em] leading-[1.15] text-slate-950">
            Benefits of
            <br />
            Renewable Energy!
          </h2>
          <p className="mt-4 text-[#5F6B7A] text-[14.5px] sm:text-[15px] leading-[1.65] max-w-[460px]">
            Solar power is a sustainable and inexhaustible resource. As long as the sun shines, we
            can harness clean electricity without relying on finite fossil fuels.
          </p>

          <div className="mt-8 space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-full bg-[#1070DB] text-white flex items-center justify-center shrink-0 shadow-[0_6px_16px_rgba(16,112,219,0.25)]">
                <SunMedium className="w-5 h-5" strokeWidth={2} />
              </div>
              <div>
                <h3 className="font-display text-[17px] font-semibold text-slate-900 leading-snug">
                  Renewable Energy Source
                </h3>
                <p className="mt-1 text-sm text-[#5F6B7A] leading-relaxed max-w-[330px]">
                  Solar power is a sustainable and inexhaustible resource.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-full bg-[#1070DB] text-white flex items-center justify-center shrink-0 shadow-[0_6px_16px_rgba(16,112,219,0.25)]">
                <ReceiptText className="w-5 h-5" strokeWidth={2} />
              </div>
              <div>
                <h3 className="font-display text-[17px] font-semibold text-slate-900 leading-snug">
                  Reduces Electricity Bills
                </h3>
                <p className="mt-1 text-sm text-[#5F6B7A] leading-relaxed max-w-[330px]">
                  By generating your own electricity from solar panels.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-9">
            <button
              type="button"
              onClick={onExploreMore}
              className="inline-flex items-center justify-center bg-[#1070DB] hover:bg-[#0D5EC0] text-white text-[13.5px] font-medium px-7 py-3 rounded-full shadow-[0_8px_20px_rgba(16,112,219,0.24)] hover:shadow-[0_10px_24px_rgba(16,112,219,0.34)] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1070DB]"
            >
              Explore More
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
