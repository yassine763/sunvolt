import { SafeImage } from './SafeImage';

interface SolutionsSectionProps {
  onExploreSolutions: () => void;
}

export function SolutionsSection({ onExploreSolutions }: SolutionsSectionProps) {
  return (
    <section id="solutions" className="w-full max-w-[1180px] mx-auto px-6 sm:px-10 py-14 sm:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        {/* Left Image */}
        <div className="lg:col-span-6">
          <div className="rounded-[20px] overflow-hidden aspect-[4/3.15] bg-slate-100">
            <SafeImage
              src="/src/assets/images/solar_turbine_closeup_1797164515845.jpg"
              alt="Blue photovoltaic solar panel rows paired with a tall wind turbine"
              fallbackTitle="Solar Solutions"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>

        {/* Right Copy */}
        <div className="lg:col-span-6 lg:pl-2">
          <h2 className="font-display text-3xl sm:text-[40px] font-medium tracking-[-0.025em] leading-[1.15] text-slate-950 max-w-md">
            Empower your home with solar solutions
          </h2>
          <p className="mt-5 text-[#5F6B7A] text-[14.5px] sm:text-[15px] leading-[1.7] max-w-[490px]">
            We are dedicated to harnessing the power of the sun to provide clean, efficient solar
            energy solutions. Our team combines engineering expertise and modern battery storage to
            help you achieve a sustainable, energy-efficient home with reliable output year-round.
          </p>

          <div className="mt-8">
            <button
              type="button"
              onClick={onExploreSolutions}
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
