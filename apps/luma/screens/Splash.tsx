"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Logo from "../components/Logo";
import { to } from "../lib/routes";

export default function Splash() {
  const router = useRouter();

  useEffect(() => {
    const t = setTimeout(() => router.push(to("/welcome")), 2600);
    return () => clearTimeout(t);
  }, [router]);

  return (
    <button
      onClick={() => router.push(to("/welcome"))}
      className="relative flex flex-1 flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-white via-[#fff2f5] to-[#f3efff]"
    >
      <div className="absolute -left-20 top-24 size-56 rounded-full bg-[#ff5f7e]/15 blur-3xl" />
      <div className="absolute -right-16 bottom-32 size-64 rounded-full bg-[#8e7cff]/15 blur-3xl" />
      <div className="animate-pop-in relative">
        <Logo size={48} />
      </div>
      <p className="relative mt-3 text-[13px] font-medium tracking-wide text-muted">Find something real</p>
    </button>
  );
}
