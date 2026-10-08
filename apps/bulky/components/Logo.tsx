/** Black rounded "B" mark, optionally with the "Bulky AI" wordmark. */
export function LogoMark({ size = 40, className = "" }: { size?: number; className?: string }) {
  return (
    <span className={`grid shrink-0 place-items-center bg-[#111] text-white ${className}`} style={{ width: size, height: size, borderRadius: size * 0.28 }}>
      <svg width={size * 0.58} height={size * 0.58} viewBox="0 0 24 24" fill="none" aria-hidden>
        <path d="M6 3h7.5a4.5 4.5 0 0 1 2.8 8A4.8 4.8 0 0 1 14 21H6V3Zm3.2 3v4.2h4a2.1 2.1 0 0 0 0-4.2h-4Zm0 7.2V18h4.5a2.4 2.4 0 0 0 0-4.8H9.2Z" fill="currentColor" fillRule="evenodd" />
      </svg>
    </span>
  );
}

export default function Logo({ size = 32, stacked, tagline }: { size?: number; stacked?: boolean; tagline?: boolean }) {
  return (
    <div className={`flex ${stacked ? "flex-col items-center gap-3" : "items-center gap-2.5"}`}>
      <LogoMark size={size * 1.5} />
      <div className={stacked ? "text-center" : ""}>
        <p className="font-extrabold leading-none tracking-tight text-ink" style={{ fontSize: size * 0.95 }}>
          Bulky AI
        </p>
        {tagline && <p className="mt-1.5 text-[12px] font-medium text-muted">Build Weight. Build Confidence.</p>}
      </div>
    </div>
  );
}
