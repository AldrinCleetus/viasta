import { useState } from 'react';

export function NeedleThreadIcon({ className = 'w-5 h-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M19.5 4.5 6 18" />
      <path d="M17.5 6.5c.8-.8 2-.8 2.5-.3s.5 1.7-.3 2.5" />
      <path
        d="M17.5 8.5c2 2.5 1.5 6.5-1.5 8.5s-7 .5-9-1.5"
        strokeDasharray="2.5 2.5"
      />
    </svg>
  );
}

export function StitchDivider({ className = '' }) {
  return <hr className={`stitch-divider ${className}`} aria-hidden="true" />;
}

export function BrandLogo({ inverted = false, className = '' }) {
  const [logoMissing, setLogoMissing] = useState(false);

  if (!logoMissing) {
    return (
      <span className={`inline-flex items-center gap-2 ${className}`}>
        <img
          src="/assets/logo.png"
          alt="White Viasta"
          onError={() => setLogoMissing(true)}
          className="h-9 w-auto object-contain"
        />
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <NeedleThreadIcon
        className={`w-5 h-5 shrink-0 ${inverted ? 'text-[#DFC496]' : 'text-[#C59B5F]'}`}
      />
      <span
        className={`font-display text-xl sm:text-2xl font-semibold tracking-[0.14em] uppercase ${
          inverted ? 'text-[#F5E6C8]' : 'text-[#4A1F2B]'
        }`}
      >
        WHITE VIASTA
      </span>
    </span>
  );
}
