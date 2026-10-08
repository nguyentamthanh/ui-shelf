"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Logo from "../components/Logo";
import Photo from "../components/Photo";
import { P } from "../lib/data";
import { to } from "../lib/routes";

export default function Splash() {
  const router = useRouter();

  useEffect(() => {
    const t = setTimeout(() => router.push(to("/welcome")), 2600);
    return () => clearTimeout(t);
  }, [router]);

  return (
    <button onClick={() => router.push(to("/welcome"))} className="relative flex flex-1 flex-col text-left">
      <Photo id={P.lakeBraies} w={900} tone="dark" className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/25 to-black/60" />
      </Photo>
      <div className="relative flex flex-1 flex-col items-center justify-center">
        <div className="animate-pop-in">
          <Logo light size={44} />
        </div>
        <p className="mt-2 text-[14px] font-medium tracking-wide text-white/85">AI Travel Companion</p>
      </div>
      <div className="relative mb-14 flex justify-center gap-1.5">
        {[0, 1, 2].map((i) => (
          <span key={i} className="size-1.5 animate-pulse rounded-full bg-white/80" style={{ animationDelay: `${i * 0.2}s` }} />
        ))}
      </div>
    </button>
  );
}
