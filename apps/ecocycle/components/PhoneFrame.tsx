"use client";

import { to } from "../lib/routes";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { BatteryFull, Signal, Wifi } from "lucide-react";
import BottomNav, { NAV_ROUTES } from "./BottomNav";
import { ToastProvider } from "./Toast";

function StatusBar() {
  return (
    <div className="hidden h-11 shrink-0 items-center justify-between px-7 pt-1 text-[14px] font-semibold md:flex">
      <span>9:41</span>
      <div className="flex items-center gap-1.5">
        <Signal size={15} strokeWidth={2.6} />
        <Wifi size={15} strokeWidth={2.6} />
        <BatteryFull size={20} strokeWidth={2} />
      </div>
    </div>
  );
}

/** On desktop, shrink the 844px-tall device so it always fits the window (no page scroll). */
function useFitScale() {
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const update = () =>
      setScale(window.innerWidth >= 768 ? Math.min(1, (window.innerHeight - 40) / 864) : 1);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return scale;
}

export default function PhoneFrame({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const showNav = NAV_ROUTES.includes(pathname);
  const isWelcome = pathname === to("/");
  const scale = useFitScale();

  return (
    <div className="theme-ecocycle flex h-dvh w-full items-center justify-center overflow-hidden bg-[#e7ece9] text-ink">
      <div
        style={scale < 1 ? { transform: `scale(${scale})` } : undefined}
        className={`relative flex h-dvh w-full shrink-0 flex-col overflow-hidden md:h-[844px] md:w-[390px] md:rounded-[48px] md:border-[10px] md:border-[#1d2320] md:shadow-[0_30px_80px_-20px_rgba(20,60,30,0.35)] ${
          isWelcome ? "bg-[#eef6ee]" : "bg-[#fafbfa]"
        }`}
      >
        <ToastProvider>
          <StatusBar />
          <main key={pathname} className="animate-page no-scrollbar flex min-h-0 flex-1 flex-col overflow-y-auto">
            {children}
          </main>
          {showNav && <BottomNav />}
          <div id="phone-overlay" className="pointer-events-none absolute inset-0 z-40" />
        </ToastProvider>
      </div>
    </div>
  );
}
