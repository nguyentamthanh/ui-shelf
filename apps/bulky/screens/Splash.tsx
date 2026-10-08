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
    <button onClick={() => router.push(to("/welcome"))} className="relative flex flex-1 flex-col items-center justify-center bg-white">
      <div className="animate-pop-in">
        <Logo size={34} stacked />
      </div>
      <p className="absolute bottom-14 text-[12px] font-medium text-muted">AI-powered weight gain.</p>
    </button>
  );
}
