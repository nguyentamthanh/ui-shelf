/** Roamly wordmark with a swooping flight-path mark. */
export default function Logo({ light, size = 32 }: { light?: boolean; size?: number }) {
  const color = light ? "#ffffff" : "var(--brand)";
  return (
    <div className="flex flex-col items-center">
      <svg width={size * 1.6} height={size} viewBox="0 0 64 40" fill="none" aria-hidden>
        <path d="M6 30 C 14 8, 34 4, 40 18 C 44 28, 30 34, 26 24 C 22 14, 40 6, 56 12" stroke={color} strokeWidth="3.2" strokeLinecap="round" />
        <path d="M51 6 L58 12 L50 15" stroke={color} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="font-extrabold tracking-tight" style={{ color, fontSize: size * 1.15, lineHeight: 1.1 }}>
        Roamly
      </span>
    </div>
  );
}
