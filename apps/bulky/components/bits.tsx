"use client";

import { useId } from "react";

export function ProgressRing({ value, max, size = 190, stroke = 16, children }: { value: number; max: number; size?: number; stroke?: number; children?: React.ReactNode }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const pct = Math.min(1, value / max);
  return (
    <div className="relative grid place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#ececec" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="#111111"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - pct)}
          className="transition-all duration-700"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">{children}</div>
    </div>
  );
}

export function Bar({ value, max, color = "#111111", className = "" }: { value: number; max: number; color?: string; className?: string }) {
  return (
    <div className={`h-2 overflow-hidden rounded-full bg-[#ececec] ${className}`}>
      <div className="h-full rounded-full transition-all duration-700" style={{ width: `${Math.min(1, value / max) * 100}%`, background: color }} />
    </div>
  );
}

export function Toggle({ on, onChange, label }: { on: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      onClick={() => onChange(!on)}
      aria-label={label}
      aria-pressed={on}
      className={`relative h-7 w-12 shrink-0 rounded-full transition ${on ? "bg-[#111]" : "bg-[#d6d6d6]"}`}
    >
      <span className={`absolute top-1 size-5 rounded-full bg-white shadow transition-all ${on ? "left-6" : "left-1"}`} />
    </button>
  );
}

/** Responsive SVG line chart with soft fill and optional dashed goal line. */
export function LineChart({ data, goal, height = 150, labels }: { data: number[]; goal?: number; height?: number; labels?: string[] }) {
  const id = useId();
  const W = 320;
  const H = height;
  const pad = 14;
  const all = goal !== undefined ? [...data, goal] : data;
  const min = Math.min(...all) - 1;
  const max = Math.max(...all) + 1;
  const x = (i: number) => pad + (i / Math.max(1, data.length - 1)) * (W - pad * 2);
  const y = (v: number) => H - pad - ((v - min) / (max - min)) * (H - pad * 2);
  const line = data.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(" ");
  const area = `${line} L${x(data.length - 1)} ${H - pad} L${x(0)} ${H - pad} Z`;
  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full">
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#111111" stopOpacity="0.12" />
            <stop offset="1" stopColor="#111111" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75].map((f) => (
          <line key={f} x1={pad} x2={W - pad} y1={pad + f * (H - pad * 2)} y2={pad + f * (H - pad * 2)} stroke="#f0f0f0" strokeWidth="1" />
        ))}
        {goal !== undefined && <line x1={pad} x2={W - pad} y1={y(goal)} y2={y(goal)} stroke="#ff9f5a" strokeWidth="1.5" strokeDasharray="5 5" />}
        <path d={area} fill={`url(#${id})`} />
        <path d={line} fill="none" stroke="#111111" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={x(data.length - 1)} cy={y(data[data.length - 1])} r="5" fill="#ffffff" stroke="#111111" strokeWidth="3" />
      </svg>
      {labels && (
        <div className="flex justify-between px-1 text-[10.5px] text-muted">
          {labels.map((l) => (
            <span key={l}>{l}</span>
          ))}
        </div>
      )}
    </div>
  );
}
