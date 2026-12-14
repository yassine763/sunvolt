import { CheckCircle2, MapPin, ShieldCheck, SunMedium, X, Zap } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { HeroSlide, ShowcaseProject } from '../data/sunvoltData';
import { SafeImage } from './SafeImage';

export type ModalState =
  | { type: 'closed' }
  | { type: 'signup'; sourceLabel?: string }
  | { type: 'contact' }
  | { type: 'estimator' }
  | { type: 'terms' }
  | { type: 'project'; project: ShowcaseProject }
  | { type: 'recent-project'; slide: HeroSlide };

interface InteractiveModalsProps {
  modal: ModalState;
  onClose: () => void;
  onSwitchToContact: () => void;
}

export function InteractiveModals({
  modal,
  onClose,
  onSwitchToContact,
}: InteractiveModalsProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // Savings estimator state
  const [monthlyBill, setMonthlyBill] = useState(190);
  const [roofSunHours, setRoofSunHours] = useState<'moderate' | 'sunny' | 'high'>('sunny');

  useEffect(() => {
    setFormError('');
    setSubmitted(false);
  }, [modal.type]);

  useEffect(() => {
    if (modal.type === 'closed') return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [modal.type, onClose]);

  if (modal.type === 'closed') return null;

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setFormError('Please enter your full name.');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError('Please enter a valid email address.');
      return;
    }
    setFormError('');
    setSubmitted(true);
  };

  const multiplier = roofSunHours === 'high' ? 0.84 : roofSunHours === 'sunny' ? 0.76 : 0.65;
  const estMonthlySavings = Math.round(monthlyBill * multiplier);
  const estAnnualSavings = estMonthlySavings * 12;
  const estSystemKw = Math.max(4, Math.round((monthlyBill / 22) * 10) / 10);

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/55 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {(modal.type === 'signup' || modal.type === 'contact') && (
          <div className="p-6 sm:p-8">
            <h3 className="font-display text-2xl font-semibold text-slate-950 pr-8">
              {modal.type === 'signup'
                ? modal.sourceLabel || 'Start Your Solar Assessment'
                : 'Contact Sunvolt Engineering'}
            </h3>
            <p className="mt-2 text-sm text-[#5F6B7A]">
              {modal.type === 'signup'
                ? 'Share your property details and our solar specialists will prepare a tailored roof layout and savings forecast.'
                : 'Have a question about installation timelines, battery storage, or commercial grids? Reach our team directly.'}
            </p>

            {submitted ? (
              <div className="mt-6 rounded-2xl bg-emerald-50 border border-emerald-200 p-5 text-emerald-900">
                <div className="flex items-center gap-2.5 font-display font-semibold">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>Request Received</span>
                </div>
                <p className="mt-2 text-sm text-emerald-800 leading-relaxed">
                  Thank you, {name}. A certified Sunvolt solar advisor will email {email} within one
                  business day.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-4 bg-[#1070DB] text-white text-xs font-medium px-5 py-2.5 rounded-full hover:bg-[#0D5EC0] transition-colors cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} noValidate className="mt-6 space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#1070DB]"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@example.com"
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#1070DB]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">
                      Phone (Optional)
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 (555) 234-5678"
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#1070DB]"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1.5">
                    Project Notes
                  </label>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your roof type, approximate electric bill, or goals..."
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#1070DB] resize-none"
                  />
                </div>
                {formError && <p className="text-xs text-rose-600">{formError}</p>}
                <div className="pt-1 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-5 py-2.5 rounded-full text-xs font-medium text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-full text-xs font-medium bg-[#1070DB] hover:bg-[#0D5EC0] text-white shadow-sm transition-colors cursor-pointer"
                  >
                    Submit Request
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {modal.type === 'estimator' && (
          <div className="p-6 sm:p-8">
            <div className="flex items-center gap-2.5 text-[#1070DB]">
              <SunMedium className="w-5 h-5" />
              <span className="text-xs font-semibold uppercase tracking-wider">
                Solar Savings Estimator
              </span>
            </div>
            <h3 className="mt-2 font-display text-2xl font-semibold text-slate-950">
              Estimate Your Annual Solar Offset
            </h3>
            <p className="mt-1.5 text-sm text-[#5F6B7A]">
              Adjust your average monthly electricity bill and sunlight exposure to preview typical
              Sunvolt system sizing.
            </p>

            <div className="mt-6 space-y-5">
              <div>
                <div className="flex items-center justify-between text-sm font-medium text-slate-800">
                  <label htmlFor="bill-range">Average Monthly Electric Bill</label>
                  <span className="text-[#1070DB] font-semibold tabular-nums">${monthlyBill}/mo</span>
                </div>
                <input
                  id="bill-range"
                  type="range"
                  min={60}
                  max={600}
                  step={10}
                  value={monthlyBill}
                  onChange={(e) => setMonthlyBill(Number(e.target.value))}
                  className="mt-2.5 w-full accent-[#1070DB] cursor-pointer"
                />
              </div>

              <div>
                <span className="block text-sm font-medium text-slate-800 mb-2">
                  Daily Sunlight Exposure
                </span>
                <div className="grid grid-cols-3 gap-2 bg-slate-100 p-1 rounded-xl">
                  {(
                    [
                      { id: 'moderate', label: 'Moderate' },
                      { id: 'sunny', label: 'Sunny' },
                      { id: 'high', label: 'High Sun' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setRoofSunHours(opt.id)}
                      className={`py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                        roofSunHours === opt.id
                          ? 'bg-white text-slate-900 shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 bg-[#F4F6FA] rounded-2xl p-4 border border-slate-200/70">
                <div>
                  <span className="text-[11px] text-[#5F6B7A]">Monthly Savings</span>
                  <p className="mt-1 font-display text-lg font-semibold text-slate-950 tabular-nums">
                    ${estMonthlySavings}
                  </p>
                </div>
                <div>
                  <span className="text-[11px] text-[#5F6B7A]">Annual Savings</span>
                  <p className="mt-1 font-display text-lg font-semibold text-[#1070DB] tabular-nums">
                    ${estAnnualSavings.toLocaleString()}
                  </p>
                </div>
                <div>
                  <span className="text-[11px] text-[#5F6B7A]">System Size</span>
                  <p className="mt-1 font-display text-lg font-semibold text-slate-950 tabular-nums">
                    {estSystemKw} kW
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-1">
                <button
                  type="button"
                  onClick={onSwitchToContact}
                  className="px-6 py-2.5 rounded-full text-xs font-medium bg-[#1070DB] hover:bg-[#0D5EC0] text-white transition-colors cursor-pointer"
                >
                  Request Custom Quote
                </button>
              </div>
            </div>
          </div>
        )}

        {modal.type === 'project' && (
          <div>
            <div className="aspect-[16/9] w-full bg-slate-100 overflow-hidden">
              <SafeImage
                src={modal.project.image}
                alt={modal.project.imageAlt}
                fallbackTitle={modal.project.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 sm:p-7">
              <div className="flex items-center gap-2 text-xs text-[#5F6B7A]">
                <MapPin className="w-3.5 h-3.5 text-[#1070DB]" />
                <span>{modal.project.location}</span>
              </div>
              <h3 className="mt-1.5 font-display text-xl font-semibold text-slate-950">
                {modal.project.title} Installation
              </h3>
              <p className="mt-2.5 text-sm text-[#5F6B7A] leading-relaxed">
                {modal.project.summary}
              </p>
              <div className="mt-5 grid grid-cols-3 gap-3 bg-[#F4F6FA] rounded-xl p-3.5 text-xs">
                <div>
                  <span className="text-[#5F6B7A]">Capacity</span>
                  <p className="mt-1 font-semibold text-slate-900 tabular-nums">
                    {modal.project.capacity}
                  </p>
                </div>
                <div>
                  <span className="text-[#5F6B7A]">Annual Yield</span>
                  <p className="mt-1 font-semibold text-slate-900 tabular-nums">
                    {modal.project.annualYield}
                  </p>
                </div>
                <div>
                  <span className="text-[#5F6B7A]">Offset</span>
                  <p className="mt-1 font-semibold text-emerald-700 tabular-nums">
                    {modal.project.carbonOffset}
                  </p>
                </div>
              </div>
              <div className="mt-5 flex justify-end">
                <button
                  type="button"
                  onClick={onSwitchToContact}
                  className="px-6 py-2.5 rounded-full text-xs font-medium bg-[#1070DB] hover:bg-[#0D5EC0] text-white transition-colors cursor-pointer"
                >
                  Inquire About Similar Project
                </button>
              </div>
            </div>
          </div>
        )}

        {modal.type === 'recent-project' && (
          <div>
            <div className="aspect-[16/9] w-full bg-slate-100 overflow-hidden">
              <SafeImage
                src={modal.slide.previewImage}
                alt={modal.slide.projectTitle}
                fallbackTitle={modal.slide.projectTitle}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 sm:p-7">
              <div className="flex items-center gap-2 text-xs text-[#1070DB] font-medium">
                <Zap className="w-3.5 h-3.5" />
                <span>Featured Recent Project · {modal.slide.projectLocation}</span>
              </div>
              <h3 className="mt-1.5 font-display text-xl font-semibold text-slate-950">
                {modal.slide.projectTitle}
              </h3>
              <p className="mt-2 text-sm text-[#5F6B7A] leading-relaxed">
                Commissioned with high-efficiency bifacial photovoltaic arrays and automated grid
                balancing, delivering {modal.slide.projectOutput} directly to regional homes.
              </p>
              <div className="mt-5 flex items-center justify-between gap-4 pt-2 border-t border-slate-100">
                <span className="text-xs font-medium text-slate-700 tabular-nums">
                  Output: {modal.slide.projectOutput}
                </span>
                <button
                  type="button"
                  onClick={onSwitchToContact}
                  className="px-5 py-2.5 rounded-full text-xs font-medium bg-[#1070DB] hover:bg-[#0D5EC0] text-white transition-colors cursor-pointer"
                >
                  Request Site Assessment
                </button>
              </div>
            </div>
          </div>
        )}

        {modal.type === 'terms' && (
          <div className="p-6 sm:p-8">
            <div className="flex items-center gap-2 text-[#1070DB]">
              <ShieldCheck className="w-5 h-5" />
              <span className="text-xs font-semibold uppercase tracking-wider">
                Service &amp; Warranty Terms
              </span>
            </div>
            <h3 className="mt-2 font-display text-xl font-semibold text-slate-950">
              Sunvolt Performance &amp; Service Guarantee
            </h3>
            <div className="mt-4 space-y-3 text-sm text-[#5F6B7A] leading-relaxed">
              <p>
                All Sunvolt residential and commercial solar arrays include a 25-year linear power
                output warranty, 10-year workmanship coverage, and real-time inverter diagnostics.
              </p>
              <p>
                Utility interconnection, structural engineering review, and municipal permit filings
                are coordinated directly by our regional installation teams prior to scheduling.
              </p>
            </div>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2.5 rounded-full text-xs font-medium bg-[#1070DB] hover:bg-[#0D5EC0] text-white transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
