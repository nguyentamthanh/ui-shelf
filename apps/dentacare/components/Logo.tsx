import { Tooth } from "./Art3D";

/** Glass tooth mark + wordmark. */
export function LogoMark({ size = 44 }: { size?: number }) {
  return (
    <span className="grid place-items-center rounded-[28%] border border-white bg-gradient-to-br from-[#e8fbff] to-[#bfe9ff] shadow-lg shadow-[#24d4df]/30" style={{ width: size, height: size }}>
      <Tooth size={size * 0.7} glow={false} />
    </span>
  );
}

export default function Logo({ size = 28, stacked }: { size?: number; stacked?: boolean }) {
  return (
    <div className={`flex ${stacked ? "flex-col items-center gap-3" : "items-center gap-2.5"}`}>
      <LogoMark size={size * 1.6} />
      <p className="font-extrabold leading-none tracking-tight text-[#075a92]" style={{ fontSize: size }}>
        Denta<span className="text-[#24d4df]">Care</span>
      </p>
    </div>
  );
}
