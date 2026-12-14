import { useState } from 'react';
import { Sun } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function SafeImage({ src, alt, className = '', fallbackTitle }: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-slate-800 via-slate-900 to-[#0D3B73] text-white/90 p-6 ${className}`}
      >
        <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center mb-3">
          <Sun className="w-6 h-6 text-sky-300" />
        </div>
        {fallbackTitle && (
          <span className="text-sm font-medium tracking-tight text-center">{fallbackTitle}</span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
