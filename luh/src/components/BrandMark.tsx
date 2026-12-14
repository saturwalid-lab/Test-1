/** Eigenes Bildzeichen der Designstudie (kein offizielles LUH-Logo). */
export function BrandMark({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" focusable="false" className="brand-mark">
      <defs>
        <linearGradient id="brand-metal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#efe3c4" />
          <stop offset=".55" stopColor="#c9b07c" />
          <stop offset="1" stopColor="#8f7647" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="14" fill="#0d2a57" />
      <path d="M16 48V28a16 16 0 0 1 32 0v20" fill="none" stroke="url(#brand-metal)" strokeWidth="5" strokeLinecap="round" />
      <path d="M26 48V32a6 6 0 0 1 12 0v16" fill="none" stroke="url(#brand-metal)" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}
