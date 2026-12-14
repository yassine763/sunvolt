import { useState } from 'react';
import { BenefitsSection } from './components/BenefitsSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { InteractiveModals, ModalState } from './components/InteractiveModals';
import { MissionSection } from './components/MissionSection';
import { NavSectionId } from './components/Navbar';
import { ShowcaseGrid } from './components/ShowcaseGrid';
import { SolutionsSection } from './components/SolutionsSection';
import { TestimonialsSection } from './components/TestimonialsSection';

export default function App() {
  const [activeNav, setActiveNav] = useState<NavSectionId>('home');
  const [modal, setModal] = useState<ModalState>({ type: 'closed' });

  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-[#1070DB]/15 selection:text-[#1070DB]">
      <main>
        <Hero
          activeNav={activeNav}
          onSelectNav={setActiveNav}
          onOpenSignUp={() =>
            setModal({ type: 'signup', sourceLabel: 'Create Your Sunvolt Solar Account' })
          }
          onOpenStartToday={() =>
            setModal({ type: 'signup', sourceLabel: 'Start Your Solar Assessment' })
          }
          onOpenRecentProject={(slide) => setModal({ type: 'recent-project', slide })}
        />

        <ShowcaseGrid
          onSelectProject={(project) => setModal({ type: 'project', project })}
        />

        <BenefitsSection onExploreMore={() => setModal({ type: 'estimator' })} />

        <MissionSection />

        <SolutionsSection
          onExploreSolutions={() =>
            setModal({ type: 'signup', sourceLabel: 'Home Solar & Storage Consultation' })
          }
        />

        <TestimonialsSection />

        <FaqSection onContactUs={() => setModal({ type: 'contact' })} />
      </main>

      <Footer
        onOpenModal={(type) => {
          if (type === 'contact') setModal({ type: 'contact' });
          else if (type === 'terms') setModal({ type: 'terms' });
          else setModal({ type: 'estimator' });
        }}
      />

      <InteractiveModals
        modal={modal}
        onClose={() => setModal({ type: 'closed' })}
        onSwitchToContact={() => setModal({ type: 'contact' })}
      />
    </div>
  );
}
