/** Simple illustrated avatar (no image assets needed). */
export default function Avatar({ size = 44 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className="shrink-0 rounded-full">
      <circle cx="32" cy="32" r="32" fill="#e3efe3" />
      <path d="M10 64 C 12 46, 52 46, 54 64 Z" fill="#2e7d32" />
      <rect x="27" y="38" width="10" height="9" rx="3" fill="#c98c62" />
      <circle cx="32" cy="28" r="12" fill="#d9a07a" />
      <path d="M19 27 C 19 14, 45 12, 45 26 C 41 22, 30 21, 24 23 C 22 24, 20 26, 19 27 Z" fill="#2b2420" />
      <circle cx="27.5" cy="29" r="1.4" fill="#2b2420" />
      <circle cx="36.5" cy="29" r="1.4" fill="#2b2420" />
      <path d="M28 34 Q 32 37 36 34" stroke="#2b2420" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    </svg>
  );
}
