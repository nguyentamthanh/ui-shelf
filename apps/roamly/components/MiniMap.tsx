/** Stylised island map (placeholder for a real map SDK). */
export default function MiniMap({ className = "", label = "Bali" }: { className?: string; label?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-2xl bg-[#dcebfb] ${className}`}>
      <svg viewBox="0 0 320 160" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
        <defs>
          <pattern id="mm-grid" width="16" height="16" patternUnits="userSpaceOnUse">
            <path d="M16 0H0V16" fill="none" stroke="#cfe0f5" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="320" height="160" fill="url(#mm-grid)" />
        <path
          d="M40 70 C 60 40, 120 30, 170 42 S 260 40, 285 62 C 300 80, 270 92, 240 98 C 210 104, 200 122, 170 128 C 150 132, 140 112, 118 108 C 90 104, 50 100, 40 70 Z"
          fill="#f3f1e7"
          stroke="#e4dfcc"
          strokeWidth="2"
        />
        <path d="M100 66 C 120 60, 140 64, 150 76 S 180 96, 205 84" fill="#cfe5c4" opacity="0.8" />
        <path d="M180 120 C 175 110, 185 104, 196 110" fill="none" stroke="#e4dfcc" strokeWidth="6" strokeLinecap="round" />
        <path d="M95 82 C 130 70, 160 92, 200 76 S 240 90, 250 70" fill="none" stroke="#3a86ff" strokeWidth="2.5" strokeDasharray="5 5" strokeLinecap="round" />
        {[
          [95, 82],
          [160, 88],
          [250, 70],
        ].map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y})`}>
            <circle r="9" fill="#3a86ff" opacity="0.2" />
            <circle r="5" fill="#3a86ff" stroke="white" strokeWidth="2" />
          </g>
        ))}
        <g transform="translate(200 112)">
          <path d="M0 0 C -3 -6, -10 -10, -10 -17 A 10 10 0 1 1 10 -17 C 10 -10, 3 -6, 0 0 Z" fill="#ff6b3d" stroke="white" strokeWidth="2" />
          <circle cy="-17" r="3.5" fill="white" />
        </g>
      </svg>
      <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold shadow-sm backdrop-blur">
        {label}
      </span>
    </div>
  );
}
