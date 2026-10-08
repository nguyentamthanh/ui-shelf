/** Chef-hat mark + serif "Plately" wordmark. */
export default function Logo({ light, size = 32, tagline }: { light?: boolean; size?: number; tagline?: boolean }) {
  const color = light ? "#ffffff" : "var(--brand)";
  return (
    <div className="flex flex-col items-center">
      <svg width={size * 1.3} height={size * 1.15} viewBox="0 0 52 46" fill="none" aria-hidden>
        <path
          d="M14 30 C 5 30, 3 18, 11 15 C 11 7, 21 3, 26 9 C 31 3, 41 7, 41 15 C 49 18, 47 30, 38 30"
          stroke={color}
          strokeWidth="3.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M14 30 V 40 H 38 V 30" stroke={color} strokeWidth="3.4" strokeLinejoin="round" />
        <path d="M21 35 H 31" stroke={color} strokeWidth="3" strokeLinecap="round" />
      </svg>
      <span className="font-serif font-bold tracking-tight" style={{ color, fontSize: size * 1.1, lineHeight: 1.15 }}>
        Plately
      </span>
      {tagline && (
        <span className="mt-1 font-semibold" style={{ color, fontSize: size * 0.42 }}>
          Cook. Share. Love.
        </span>
      )}
    </div>
  );
}
