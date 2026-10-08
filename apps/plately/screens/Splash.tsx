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
    <button
      onClick={() => router.push(to("/welcome"))}
      className="relative flex flex-1 flex-col overflow-hidden bg-gradient-to-b from-white via-[#fff6f0] to-[#ffe9dc] text-left"
    >
      <div className="flex flex-1 flex-col items-center justify-center pb-24">
        <div className="animate-pop-in">
          <Logo size={44} tagline />
        </div>
      </div>
      <div className="absolute -bottom-16 -right-16 size-64 overflow-hidden rounded-full shadow-2xl shadow-orange-900/20">
        <Photo id={P.ingredients} w={500} className="h-full w-full" />
      </div>
      <div className="absolute -bottom-10 -left-12 size-40 overflow-hidden rounded-full opacity-90 shadow-xl shadow-orange-900/10">
        <Photo id={P.salad} w={300} className="h-full w-full" />
      </div>
    </button>
  );
}
