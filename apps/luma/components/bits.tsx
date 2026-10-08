import { BadgeCheck } from "lucide-react";

export const GRADIENT = "bg-gradient-to-r from-[#ff5f7e] to-[#8e7cff]";

export function Verified({ size = 18, light }: { size?: number; light?: boolean }) {
  return <BadgeCheck size={size} className={light ? "fill-sky-400 text-white" : "fill-sky-500 text-white"} aria-label="Verified" />;
}

export function MatchPill({ value, light }: { value: number; light?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold ${
        light ? "bg-white/25 text-white backdrop-blur-md" : "bg-gradient-to-r from-[#fff0f3] to-[#f1eeff] text-brand"
      }`}
    >
      {value}% match
    </span>
  );
}

export function ActiveDot({ className = "" }: { className?: string }) {
  return <span className={`inline-block size-2.5 rounded-full bg-[#22c55e] ring-2 ring-white ${className}`} />;
}

export function Toggle({ on, onChange, label }: { on: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      onClick={() => onChange(!on)}
      aria-label={label}
      aria-pressed={on}
      className={`relative h-7 w-12 shrink-0 rounded-full transition ${on ? "bg-[#22a861]" : "bg-gray-300"}`}
    >
      <span className={`absolute top-1 size-5 rounded-full bg-white shadow transition-all ${on ? "left-6" : "left-1"}`} />
    </button>
  );
}

/** Two-thumb range slider built from two range inputs. */
export function RangeSlider({
  min,
  max,
  value,
  onChange,
}: {
  min: number;
  max: number;
  value: [number, number];
  onChange: (v: [number, number]) => void;
}) {
  const pct = (n: number) => ((n - min) / (max - min)) * 100;
  return (
    <div className="relative h-6">
      <div className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-[#f1e6ea]" />
      <div
        className="absolute top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-gradient-to-r from-[#ff5f7e] to-[#8e7cff]"
        style={{ left: `${pct(value[0])}%`, right: `${100 - pct(value[1])}%` }}
      />
      {[0, 1].map((i) => (
        <input
          key={i}
          type="range"
          min={min}
          max={max}
          value={value[i]}
          onChange={(e) => {
            const n = +e.target.value;
            onChange(i === 0 ? [Math.min(n, value[1] - 1), value[1]] : [value[0], Math.max(n, value[0] + 1)]);
          }}
          className="range-thumb pointer-events-none absolute inset-0 w-full appearance-none bg-transparent"
        />
      ))}
    </div>
  );
}
