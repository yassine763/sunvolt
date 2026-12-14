interface SunvoltLogoProps {
  variant?: 'light' | 'dark';
}

export function SunvoltLogo({ variant = 'light' }: SunvoltLogoProps) {
  const iconColor = variant === 'light' ? '#FFFFFF' : '#1070DB';
  const textColor = variant === 'light' ? 'text-white' : 'text-slate-900';

  return (
    <a
      href="#home"
      className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#1070DB] rounded-md"
    >
      <svg
        width="20"
        height="22"
        viewBox="0 0 20 22"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M11.6 1.5L3.2 12.1H9.8L8.4 20.5L16.8 9.9H10.2L11.6 1.5Z"
          fill={iconColor}
          stroke={iconColor}
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </svg>
      <span
        className={`font-display text-[17px] font-bold tracking-[0.04em] uppercase ${textColor}`}
      >
        SUNVOLT
      </span>
    </a>
  );
}
