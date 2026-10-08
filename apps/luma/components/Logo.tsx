/** Heart mark + "Luma" wordmark. */
export default function Logo({ light, size = 32 }: { light?: boolean; size?: number }) {
  const color = light ? "#ffffff" : "var(--ink)";
  return (
    <div className="flex flex-col items-center">
      <svg width={size * 1.2} height={size * 1.1} viewBox="0 0 48 44" aria-hidden>
        <defs>
          <linearGradient id="luma-g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={light ? "#ffffff" : "#ff5f7e"} />
            <stop offset="1" stopColor={light ? "#ffe3ea" : "#8e7cff"} />
          </linearGradient>
        </defs>
        <path d="M24 42 C 8 30, 2 22, 2 13 A 11 11 0 0 1 24 8 A 11 11 0 0 1 46 13 C 46 22, 40 30, 24 42 Z" fill="url(#luma-g)" />
        <path d="M14 15 a 5 5 0 0 1 6 -4" stroke="white" strokeOpacity="0.7" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </svg>
      <span className="mt-1 font-serif font-semibold tracking-tight" style={{ color, fontSize: size * 1.05, lineHeight: 1.1 }}>
        Luma
      </span>
    </div>
  );
}
