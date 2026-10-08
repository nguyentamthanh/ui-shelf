"use client";

import { useId } from "react";
import type { TreatmentKind } from "../lib/data";

const MOLAR =
  "M30 10 C 17 8, 7 21, 11 40 C 13 52, 19 58, 21 72 C 22 85, 27 94, 34 91 C 41 88, 41 74, 50 74 C 59 74, 59 88, 66 91 C 73 94, 78 85, 79 72 C 81 58, 87 52, 89 40 C 93 21, 83 8, 70 10 C 62 11, 58 17, 50 17 C 42 17, 38 11, 30 10 Z";

/** Glossy pearlescent molar. */
export function Tooth({ size = 120, glow = true, className = "" }: { size?: number; glow?: boolean; className?: string }) {
  const id = useId();
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className={className} aria-hidden>
      <defs>
        <radialGradient id={`${id}b`} cx="35%" cy="25%" r="85%">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.55" stopColor="#eef8ff" />
          <stop offset="1" stopColor="#b9e2fb" />
        </radialGradient>
        <filter id={`${id}g`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
      </defs>
      {glow && <path d={MOLAR} fill="#7fe3ee" opacity="0.55" filter={`url(#${id}g)`} />}
      <path d={MOLAR} fill={`url(#${id}b)`} stroke="#bfe6fa" strokeWidth="1.2" />
      <path d="M24 18 C 17 22, 15 32, 17 40" stroke="#fff" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.9" />
      <ellipse cx="62" cy="30" rx="8" ry="4" fill="#fff" opacity="0.55" transform="rotate(-20 62 30)" />
      <path d="M38 52 C 46 58, 54 58, 62 52" stroke="#a5d8f5" strokeWidth="1.6" strokeLinecap="round" fill="none" opacity="0.7" />
    </svg>
  );
}

/** Translucent aqua medical shield. */
export function Shield({ size = 80, className = "" }: { size?: number; className?: string }) {
  const id = useId();
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className={className} aria-hidden>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#bff7ff" stopOpacity="0.95" />
          <stop offset="1" stopColor="#1fb8d8" stopOpacity="0.85" />
        </linearGradient>
      </defs>
      <path d="M50 6 L86 18 V48 C86 70 70 86 50 94 C30 86 14 70 14 48 V18 Z" fill={`url(#${id})`} stroke="#fff" strokeWidth="2" />
      <path d="M50 14 L78 23 V47 C78 64 66 77 50 84" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.45" />
      <path d="M50 34 V62 M36 48 H64" stroke="#fff" strokeWidth="8" strokeLinecap="round" />
    </svg>
  );
}

export function Sparkle({ x, y, s = 1, delay = 0, color = "#8af5ff" }: { x: number; y: number; s?: number; delay?: number; color?: string }) {
  return (
    <path
      className="dc-twinkle"
      style={{ animationDelay: `${delay}s` }}
      transform={`translate(${x} ${y}) scale(${s})`}
      d="M0 -8 C 1 -2, 2 -1, 8 0 C 2 1, 1 2, 0 8 C -1 2, -2 1, -8 0 C -2 -1, -1 -2, 0 -8 Z"
      fill={color}
    />
  );
}

/** Hero: floating tooth with cyan orbital ring, sparkles and bubbles. */
export function ToothHero({ size = 260, shield }: { size?: number; shield?: boolean }) {
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <radialGradient id="dch-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#8af5ff" stopOpacity="0.55" />
            <stop offset="1" stopColor="#8af5ff" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="100" cy="100" r="95" fill="url(#dch-glow)" />
        <g className="dc-spin">
          <ellipse cx="100" cy="108" rx="88" ry="26" fill="none" stroke="#24d4df" strokeWidth="2.4" opacity="0.85" transform="rotate(-18 100 108)" />
          <circle cx="22" cy="125" r="5" fill="#24d4df" />
        </g>
        <Sparkle x={26} y={40} s={1.2} />
        <Sparkle x={176} y={56} s={0.9} delay={0.8} />
        <Sparkle x={160} y={168} s={1} delay={1.4} color="#fff" />
        <circle cx="36" cy="150" r="9" fill="#fff" opacity="0.55" stroke="#bfe6fa" />
        <circle cx="170" cy="120" r="6" fill="#fff" opacity="0.6" stroke="#bfe6fa" />
      </svg>
      <div className="dc-float absolute inset-0 grid place-items-center">
        <Tooth size={size * 0.62} />
      </div>
      {shield && <Shield size={size * 0.38} className="absolute -bottom-1 -right-1" />}
    </div>
  );
}

/** Glass calendar with a tooth. */
export function CalendarArt({ size = 150 }: { size?: number }) {
  return (
    <div className="dc-float relative" style={{ width: size, height: size }}>
      <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <linearGradient id="dcc" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="1" stopColor="#d6efff" />
          </linearGradient>
        </defs>
        <rect x="14" y="22" width="92" height="84" rx="18" fill="url(#dcc)" stroke="#bfe6fa" strokeWidth="2" />
        <path d="M14 44 H106" stroke="#bfe6fa" strokeWidth="2" />
        <rect x="14" y="22" width="92" height="22" rx="18" fill="#24d4df" opacity="0.9" />
        <rect x="14" y="36" width="92" height="8" fill="#24d4df" opacity="0.9" />
        <rect x="34" y="12" width="8" height="20" rx="4" fill="#075a92" />
        <rect x="78" y="12" width="8" height="20" rx="4" fill="#075a92" />
        {[0, 1, 2, 3].map((r) =>
          [0, 1, 2, 3, 4].map((c) => <rect key={`${r}${c}`} x={24 + c * 15} y={52 + r * 13} width="9" height="8" rx="2.5" fill="#d3eafa" />)
        )}
      </svg>
      <div className="absolute bottom-3 right-1">
        <Tooth size={size * 0.5} glow={false} />
      </div>
    </div>
  );
}

/** Check badge for success states. */
export function CheckBadge({ size = 56 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" aria-hidden>
      <defs>
        <linearGradient id="dcck" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6df0e6" />
          <stop offset="1" stopColor="#1fb8d8" />
        </linearGradient>
      </defs>
      <circle cx="30" cy="30" r="28" fill="url(#dcck)" />
      <circle cx="30" cy="30" r="28" fill="none" stroke="#fff" strokeOpacity="0.6" strokeWidth="2" />
      <path d="M18 31 L26 39 L43 21" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
}

/** Glossy 3D treatment icon: pearly tooth + a per-treatment accessory. */
export function TreatIcon({ kind, size = 64 }: { kind: TreatmentKind; size?: number }) {
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <linearGradient id={`dct-${kind}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#bff7ff" />
            <stop offset="1" stopColor="#1fb8d8" />
          </linearGradient>
        </defs>
        {kind === "emergency" ? (
          <>
            <rect x="10" y="10" width="80" height="80" rx="24" fill="#ff6b78" />
            <path d="M50 28 V72 M28 50 H72" stroke="#fff" strokeWidth="14" strokeLinecap="round" />
            <path d="M22 26 C 30 16, 44 14, 54 14" stroke="#fff" strokeOpacity="0.5" strokeWidth="4" strokeLinecap="round" fill="none" />
          </>
        ) : (
          <>
            <g transform="translate(14 8) scale(0.72)">
              <path d={MOLAR} fill="#fff" stroke="#bfe6fa" strokeWidth="1.5" />
              <path d="M24 18 C 17 22, 15 32, 17 40" stroke="#dff3ff" strokeWidth="5" strokeLinecap="round" fill="none" />
            </g>
            {kind === "whitening" && (
              <>
                <Sparkle x={80} y={22} s={1.4} />
                <Sparkle x={20} y={68} s={0.9} delay={0.6} color="#24d4df" />
                <rect x="60" y="62" width="30" height="9" rx="4.5" fill={`url(#dct-${kind})`} transform="rotate(-35 75 66)" />
              </>
            )}
            {kind === "braces" && (
              <>
                <path d="M24 44 H76" stroke="#7a8fa0" strokeWidth="3" strokeLinecap="round" />
                {[30, 46, 62].map((x) => (
                  <rect key={x} x={x - 5} y="38" width="10" height="12" rx="3" fill={`url(#dct-${kind})`} stroke="#fff" strokeWidth="1.2" />
                ))}
              </>
            )}
            {kind === "implants" && (
              <>
                <rect x="40" y="62" width="20" height="30" rx="6" fill="#9aa9b6" />
                {[68, 75, 82].map((y) => (
                  <path key={y} d={`M38 ${y} H62`} stroke="#d3dde5" strokeWidth="2.5" />
                ))}
              </>
            )}
            {kind === "cleaning" && (
              <>
                <circle cx="78" cy="26" r="9" fill="#fff" opacity="0.8" stroke="#8af5ff" strokeWidth="2" />
                <circle cx="88" cy="46" r="5" fill="#fff" opacity="0.8" stroke="#8af5ff" strokeWidth="2" />
                <circle cx="20" cy="30" r="6" fill="#fff" opacity="0.8" stroke="#8af5ff" strokeWidth="2" />
              </>
            )}
            {kind === "cosmetic" && (
              <>
                <path d="M78 14 L82 26 L94 30 L82 34 L78 46 L74 34 L62 30 L74 26 Z" fill="#ffd36e" />
                <Sparkle x={18} y={70} s={1} color="#24d4df" />
              </>
            )}
            {kind === "checkup" && (
              <>
                <circle cx="74" cy="66" r="14" fill="none" stroke={`url(#dct-${kind})`} strokeWidth="5" />
                <path d="M84 77 L94 90" stroke="#075a92" strokeWidth="6" strokeLinecap="round" />
              </>
            )}
            {kind === "pain" && <path d="M80 14 L68 38 H80 L70 62 L92 32 H79 L88 14 Z" fill="#ffb347" stroke="#fff" strokeWidth="1.5" />}
          </>
        )}
      </svg>
    </div>
  );
}

/** Frosted glass folder (records). */
export function FolderArt({ size = 52, label }: { size?: number; label?: string }) {
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg viewBox="0 0 80 80" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <linearGradient id="dcf" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#d6f6ff" />
            <stop offset="1" stopColor="#5ac8ee" />
          </linearGradient>
        </defs>
        <path d="M8 22 a8 8 0 0 1 8 -8 h16 l8 8 h24 a8 8 0 0 1 8 8 v32 a8 8 0 0 1 -8 8 H16 a8 8 0 0 1 -8 -8 Z" fill="url(#dcf)" />
        <path d="M8 34 H72 V62 a8 8 0 0 1 -8 8 H16 a8 8 0 0 1 -8 -8 Z" fill="#fff" opacity="0.45" />
        <rect x="26" y="42" width="28" height="4" rx="2" fill="#fff" opacity="0.9" />
        <rect x="26" y="50" width="18" height="4" rx="2" fill="#fff" opacity="0.7" />
      </svg>
      {label && <span className="sr-only">{label}</span>}
    </div>
  );
}
