import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { SunvoltLogo } from './SunvoltLogo';

export type NavSectionId = 'home' | 'services' | 'blog' | 'about' | 'contact';

interface NavbarProps {
  activeNav: NavSectionId;
  onSelectNav: (id: NavSectionId) => void;
  onOpenSignUp: () => void;
}

const NAV_ITEMS: { id: NavSectionId; label: string; href: string }[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'blog', label: 'Blog', href: '#blog' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export function Navbar({ activeNav, onSelectNav, onOpenSignUp }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (id: NavSectionId) => {
    onSelectNav(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="relative z-30 w-full px-5 sm:px-9 lg:px-12 pt-5 sm:pt-7">
      <div className="flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <SunvoltLogo variant="light" />

        {/* Zone 2: 5 concise single-line nav links inside floating pill bar */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-1 bg-white/95 backdrop-blur-md rounded-full p-1 shadow-[0_6px_24px_rgba(15,23,42,0.12)]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeNav === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => handleNavClick(item.id)}
                className={`px-4 py-1.5 rounded-full text-[13px] font-medium transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#1070DB] ${
                  isActive
                    ? 'bg-[#1070DB] text-white shadow-sm'
                    : 'text-slate-700 hover:text-[#1070DB] hover:bg-slate-100/70'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenSignUp}
            className="inline-flex items-center gap-2.5 bg-white hover:bg-slate-50 text-slate-900 rounded-full pl-4 pr-1.5 py-1.5 text-[13px] font-medium shadow-[0_6px_20px_rgba(15,23,42,0.14)] hover:shadow-lg transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer group focus-visible:outline-2 focus-visible:outline-white"
          >
            <span>Sign Up</span>
            <span className="w-7 h-7 rounded-full bg-[#1070DB] text-white flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
              <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2.25} />
            </span>
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden w-10 h-10 rounded-full bg-white/95 text-slate-900 flex items-center justify-center shadow-md cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden mt-3 bg-white/95 backdrop-blur-md rounded-2xl p-2 shadow-xl border border-white/40 flex flex-col gap-1"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeNav === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => handleNavClick(item.id)}
                className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#1070DB] text-white'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
}
