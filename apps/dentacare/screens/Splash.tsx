"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { LoaderCircle } from "lucide-react";
import { Sparkle, Tooth } from "../components/Art3D";
import { to } from "../lib/routes";

export default function Splash() {
  const router = useRouter();

  useEffect(() => {
    const t = setTimeout(() => router.push(to("/welcome")), 2600);
    return () => clearTimeout(t);
  }, [router]);

  return (
    <button onClick={() => router.push(to("/welcome"))} className="relative flex flex-1 flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#f7fbff] via-[#e3f4ff] to-[#c9e9ff]">
      <div className="absolute left-1/2 top-1/3 size-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8af5ff]/50 blur-3xl" />
      <svg viewBox="0 0 200 200" className="absolute left-1/2 top-1/3 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2" aria-hidden>
        <Sparkle x={30} y={50} s={1.4} />
        <Sparkle x={170} y={40} s={1} delay={0.7} />
        <Sparkle x={160} y={160} s={1.2} delay={1.3} color="#fff" />
        <Sparkle x={36} y={150} s={0.9} delay={0.4} color="#fff" />
      </svg>
      <div className="dc-float relative animate-pop-in">
        <Tooth size={150} />
      </div>
      <h1 className="relative mt-6 text-[34px] font-extrabold tracking-tight text-[#075a92]">
        Denta<span className="text-[#24d4df]">Care</span>
      </h1>
      <p className="relative mt-1 text-[13px] font-medium text-muted">Your Smile, Our Care</p>
      <LoaderCircle size={22} className="absolute bottom-16 animate-spin text-[#24d4df]" />
    </button>
  );
}
