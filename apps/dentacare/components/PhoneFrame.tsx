"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { BatteryFull, Signal, Wifi } from "lucide-react";
import { to } from "../lib/routes";
import BottomNav, { NAV_ROUTES } from "./BottomNav";
import { ToastProvider } from "./Toast";

/** Screens that run edge-to-edge under the status bar (no top padding) */
const FULL_BLEED = [to("/"), to("/welcome"), to("/dentist"), to("/video"), to("/treatment"), to("/clinic")];
/** Screens with a photo behind the status bar */
const DARK_TOP = [to("/video")];

function StatusBar({ light }: { light: boolean }) {
  return (
    <div className={`pointer-events-none absolute inset-x-0 top-0 z-30 hidden h-11 items-center justify-between px-7 pt-1 text-[14px] font-semibold md:flex ${light ? "text-white" : "text-ink"}`}>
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
    const update = () => setScale(window.innerWidth >= 768 ? Math.min(1, (window.innerHeight - 40) / 864) : 1);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return scale;
}

export default function PhoneFrame({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const showNav = NAV_ROUTES.includes(pathname);
  const fullBleed = FULL_BLEED.includes(pathname);
  const scale = useFitScale();

  return (
    <div className="theme-dentacare flex h-dvh w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#e6f5ff] via-[#f3fbff] to-[#d9f1ff] text-ink">
      <div
        style={scale < 1 ? { transform: `scale(${scale})` } : undefined}
        className="relative flex h-dvh w-full shrink-0 flex-col overflow-hidden bg-gradient-to-b from-[#f7fbff] to-[#eaf6ff] md:h-[844px] md:w-[390px] md:rounded-[48px] md:border-[10px] md:border-[#17324a] md:shadow-[0_30px_80px_-20px_rgba(36,212,223,0.45)]"
      >
        <ToastProvider>
          <StatusBar light={DARK_TOP.includes(pathname)} />
          <main key={pathname} className={`animate-page no-scrollbar flex min-h-0 flex-1 flex-col overflow-y-auto ${fullBleed ? "" : "md:pt-11"}`}>
            {children}
          </main>
          {showNav && <BottomNav />}
          <div id="phone-overlay" className="pointer-events-none absolute inset-0 z-40" />
        </ToastProvider>
      </div>
    </div>
  );
}
