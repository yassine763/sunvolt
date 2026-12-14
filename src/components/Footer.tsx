import { ArrowRight, CheckCircle2, Mail, Phone } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { FOOTER_COLUMNS } from '../data/sunvoltData';
import { SunvoltLogo } from './SunvoltLogo';

interface FooterProps {
  onOpenModal: (type: 'contact' | 'terms' | 'estimator') => void;
}

export function Footer({ onOpenModal }: FooterProps) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Please enter a valid email address.');
      setSubscribed(false);
      return;
    }
    setError('');
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer id="contact" className="w-full bg-[#F6F8FB] border-t border-slate-200/70">
      <div className="w-full max-w-[1180px] mx-auto px-6 sm:px-10 pt-14 sm:pt-16 pb-12">
        {/* Top Row: Brand & Contact Info + Newsletter */}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-10 pb-12 border-b border-slate-200/80">
          <div>
            <SunvoltLogo variant="dark" />
            <div className="mt-5 space-y-2.5 text-sm text-[#5F6B7A]">
              <a
                href="mailto:hello@sunvolt.energy"
                className="flex items-center gap-2.5 hover:text-[#1070DB] transition-colors w-fit"
              >
                <Mail className="w-4 h-4 text-slate-600 shrink-0" />
                <span>hello@sunvolt.energy</span>
              </a>
              <a
                href="tel:+18005550194"
                className="flex items-center gap-2.5 hover:text-[#1070DB] transition-colors w-fit tabular-nums"
              >
                <Phone className="w-4 h-4 text-slate-600 shrink-0" />
                <span>+1 (800) 555-0194</span>
              </a>
            </div>
          </div>

          <div className="w-full md:max-w-[330px]">
            <h3 className="font-display text-[15px] font-semibold text-slate-900">Newsletter</h3>
            <p className="mt-2 text-[13px] leading-relaxed text-[#5F6B7A]">
              Receive clean energy guides, solar tax credit updates, and seasonal performance tips.
            </p>
            <form onSubmit={handleSubmit} noValidate className="mt-4">
              <div className="flex items-center bg-[#E8ECF2] rounded-full p-1 pl-4 focus-within:ring-2 focus-within:ring-[#1070DB]/40 transition-shadow">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Your Email"
                  aria-label="Email address for newsletter"
                  className="bg-transparent text-sm text-slate-900 placeholder:text-slate-500 flex-1 min-w-0 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="w-9 h-9 rounded-full bg-[#1070DB] hover:bg-[#0D5EC0] text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
              {error && <p className="mt-2 text-xs text-rose-600">{error}</p>}
              {subscribed && (
                <p className="mt-2 text-xs text-emerald-700 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>Subscribed! Check your inbox for our solar welcome guide.</span>
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Bottom Link Columns */}
        <div className="pt-10 grid grid-cols-2 sm:grid-cols-4 gap-8">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 className="font-display text-[14px] font-semibold text-slate-900">{col.title}</h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    {'modal' in link && link.modal ? (
                      <button
                        type="button"
                        onClick={() => onOpenModal(link.modal)}
                        className="text-[13px] text-[#5F6B7A] hover:text-[#1070DB] transition-colors cursor-pointer text-left"
                      >
                        {link.label}
                      </button>
                    ) : (
                      <a
                        href={link.href}
                        className="text-[13px] text-[#5F6B7A] hover:text-[#1070DB] transition-colors"
                      >
                        {link.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-6 border-t border-slate-200/70 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#5F6B7A]">
          <p>© {new Date().getFullYear()} Sunvolt Clean Energy Inc. All rights reserved.</p>
          <p>Solar &amp; Hybrid Grid Engineering</p>
        </div>
      </div>
    </footer>
  );
}
