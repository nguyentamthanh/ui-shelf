/** A static, hand-drawn city map in a 400x400 SVG space. Children are drawn on top in the same coordinates. */
export default function FakeMap({
  children,
  className = "",
}: {
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 400 400"
      preserveAspectRatio="xMidYMid slice"
      className={`block h-full w-full ${className}`}
    >
      <rect width="400" height="400" fill="#eef1f2" />

      {/* blocks */}
      <g fill="#e3e8ea">
        <rect x="10" y="10" width="70" height="60" rx="6" />
        <rect x="100" y="15" width="90" height="50" rx="6" />
        <rect x="215" y="10" width="60" height="70" rx="6" />
        <rect x="300" y="20" width="85" height="45" rx="6" />
        <rect x="20" y="160" width="60" height="80" rx="6" />
        <rect x="160" y="150" width="70" height="60" rx="6" />
        <rect x="320" y="250" width="70" height="60" rx="6" />
        <rect x="150" y="320" width="80" height="60" rx="6" />
        <rect x="260" y="330" width="50" height="55" rx="6" />
      </g>

      {/* parks */}
      <g fill="#dcefdc">
        <rect x="100" y="230" width="80" height="60" rx="10" />
        <rect x="290" y="130" width="70" height="55" rx="10" />
        <circle cx="40" cy="340" r="30" />
      </g>

      {/* river */}
      <path
        d="M-10 395 C 60 360, 120 390, 180 300 S 260 230, 410 260"
        fill="none"
        stroke="#d6e7f3"
        strokeWidth="14"
        opacity="0.8"
      />

      {/* minor roads */}
      <g stroke="#ffffff" strokeWidth="5" fill="none" strokeLinecap="round">
        <path d="M0 90 H400" />
        <path d="M0 300 H400" />
        <path d="M90 0 V400" />
        <path d="M290 0 V400" />
        <path d="M140 90 L 140 220" />
        <path d="M240 220 L 240 400" />
        <path d="M0 140 L 120 60" />
        <path d="M200 0 L 260 90" />
      </g>

      {/* main roads */}
      <g stroke="#ffffff" strokeWidth="10" fill="none" strokeLinecap="round">
        <path d="M0 220 H400" />
        <path d="M200 0 V400" />
        <path d="M0 40 L 400 360" opacity="0.9" />
      </g>
      <g stroke="#e6eaec" strokeWidth="1" fill="none">
        <path d="M0 220 H400" strokeDasharray="6 8" />
        <path d="M200 0 V400" strokeDasharray="6 8" />
      </g>

      {children}
    </svg>
  );
}

/** Teardrop map pin drawn with its tip at (x, y). */
export function Pin({
  x,
  y,
  color = "#2e7d32",
  scale = 1,
  children,
}: {
  x: number;
  y: number;
  color?: string;
  scale?: number;
  children?: React.ReactNode;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cx="0" cy="0" rx="6" ry="2.5" fill="black" opacity="0.15" />
      <path
        d="M0 0 C -4 -8, -13 -14, -13 -24 A 13 13 0 1 1 13 -24 C 13 -14, 4 -8, 0 0 Z"
        fill={color}
        stroke="white"
        strokeWidth="2"
      />
      {children ?? <circle cx="0" cy="-24" r="5" fill="white" />}
    </g>
  );
}
