import { SHOWCASE_PROJECTS, ShowcaseProject } from '../data/sunvoltData';
import { SafeImage } from './SafeImage';

interface ShowcaseGridProps {
  onSelectProject: (project: ShowcaseProject) => void;
}

export function ShowcaseGrid({ onSelectProject }: ShowcaseGridProps) {
  return (
    <section id="services" className="w-full max-w-[1180px] mx-auto px-6 sm:px-10 pt-20 sm:pt-24 pb-12">
      {/* Split Header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
        <div className="lg:col-span-6">
          <h2 className="font-display text-3xl sm:text-[40px] font-medium tracking-[-0.025em] leading-[1.14] text-slate-950 max-w-md">
            Discover Excellence in Clean Energy.
          </h2>
        </div>
        <div className="lg:col-span-6 lg:pt-1">
          <p className="text-[#5F6B7A] text-[14.5px] sm:text-[15px] leading-[1.65] max-w-[460px] lg:ml-auto">
            Explore our utility-scale solar and wind installations engineered for long-term
            resilience. Whether powering a municipal district or a rural microgrid, our team makes
            transitioning to renewable power effortless and dependable.
          </p>
        </div>
      </div>

      {/* 3-Column Rounded Card Grid */}
      <div className="mt-11 sm:mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-7">
        {SHOWCASE_PROJECTS.map((project) => (
          <button
            key={project.id}
            type="button"
            onClick={() => onSelectProject(project)}
            className="group text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1070DB] rounded-2xl"
          >
            <div className="rounded-[18px] overflow-hidden aspect-[1/1.06] bg-slate-100">
              <SafeImage
                src={project.image}
                alt={project.imageAlt}
                fallbackTitle={project.title}
                className={`w-full h-full object-cover ${
                  project.imagePosition || 'object-center'
                } transition-transform duration-500 ease-out group-hover:scale-[1.04]`}
              />
            </div>
            <div className="mt-3.5 flex items-baseline justify-between gap-2">
              <h3 className="font-display text-[15px] font-medium text-slate-900 group-hover:text-[#1070DB] transition-colors">
                {project.title}
              </h3>
              <span className="text-xs text-[#5F6B7A] tabular-nums">{project.capacity}</span>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
