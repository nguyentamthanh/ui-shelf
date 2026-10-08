"use client";

import { useState } from "react";
import { Heart, Star } from "lucide-react";

/** Selectable pill chip */
export function Chip({
  active,
  onClick,
  children,
  className = "",
}: {
  active?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-2 text-[12.5px] font-medium transition ${
        active
          ? "border-brand bg-brand text-white shadow-md shadow-brand/25"
          : "border-line bg-white text-ink hover:border-brand/40"
      } ${className}`}
    >
      {children}
    </button>
  );
}

/** Small metadata pill, e.g. "4 Days" */
export function Meta({ children, dark }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium ${
        dark ? "bg-white/20 text-white backdrop-blur-md" : "bg-brand-soft text-brand"
      }`}
    >
      {children}
    </span>
  );
}

export function Rating({ value, light, reviews }: { value: number; light?: boolean; reviews?: string }) {
  return (
    <span className={`inline-flex items-center gap-1 text-[12px] font-semibold ${light ? "text-white" : "text-ink"}`}>
      <Star size={13} className="fill-amber-400 text-amber-400" />
      {value.toFixed(1)}
      {reviews && <span className={`font-normal ${light ? "text-white/75" : "text-muted"}`}>({reviews})</span>}
    </span>
  );
}

/** Frosted heart toggle for saving */
export function SaveButton({ initial = false, className = "" }: { initial?: boolean; className?: string }) {
  const [saved, setSaved] = useState(initial);
  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        setSaved((s) => !s);
      }}
      aria-label={saved ? "Unsave" : "Save"}
      className={`grid size-9 place-items-center rounded-full bg-white/25 text-white backdrop-blur-md transition active:scale-90 ${className}`}
    >
      <Heart size={17} className={saved ? "fill-rose-500 text-rose-500" : ""} />
    </button>
  );
}

export function PrimaryButton({
  children,
  onClick,
  className = "",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#ff6b4a] to-[#ffa63d] py-4 text-[15px] font-semibold text-white shadow-lg shadow-brand/30 transition hover:brightness-105 active:scale-[0.98] ${className}`}
    >
      {children}
    </button>
  );
}

export function SectionTitle({ title, action, onAction }: { title: string; action?: string; onAction?: () => void }) {
  return (
    <div className="flex items-center justify-between">
      <h2 className="text-[17px] font-bold tracking-tight">{title}</h2>
      {action && (
        <button onClick={onAction} className="text-[12.5px] font-semibold text-brand">
          {action}
        </button>
      )}
    </div>
  );
}

export function GoogleIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden>
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}

export function AppleIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M16.37 12.6c-.02-2.2 1.8-3.26 1.88-3.31-1.02-1.5-2.62-1.7-3.19-1.72-1.36-.14-2.65.8-3.34.8-.69 0-1.75-.78-2.88-.76-1.48.02-2.85.86-3.61 2.19-1.54 2.67-.39 6.62 1.11 8.79.73 1.06 1.6 2.25 2.75 2.2 1.1-.04 1.52-.71 2.85-.71 1.33 0 1.71.71 2.88.69 1.19-.02 1.94-1.08 2.67-2.14.84-1.23 1.19-2.42 1.21-2.48-.03-.01-2.32-.89-2.33-3.55zM14.18 6.13c.61-.74 1.02-1.76.91-2.78-.88.04-1.94.59-2.57 1.32-.56.65-1.06 1.69-.93 2.69.98.08 1.98-.5 2.59-1.23z" />
    </svg>
  );
}
