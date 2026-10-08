"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Camera, House, TrendingUp, User, Utensils } from "lucide-react";
import { to } from "../lib/routes";

const tabs = [
  { href: to("/home"), label: "Home", icon: House },
  { href: to("/foods"), label: "Foods", icon: Utensils },
  { href: to("/camera"), label: "Scan", icon: Camera },
  { href: to("/progress"), label: "Progress", icon: TrendingUp },
  { href: to("/profile"), label: "Profile", icon: User },
];

export const NAV_ROUTES = tabs.filter((t) => t.label !== "Scan").map((t) => t.href);

export default function BottomNav() {
  const pathname = usePathname();
  return (
    <nav className="flex shrink-0 items-start justify-around border-t border-line bg-white/90 px-2 pb-6 pt-2 backdrop-blur-xl">
      {tabs.map(({ href, label, icon: Icon }) => {
        const active = pathname === href;
        if (label === "Scan") {
          return (
            <Link key={href} href={href} className="-mt-5 flex w-16 flex-col items-center gap-1 text-[10.5px] text-muted" aria-label="AI scan">
              <span className="grid size-14 place-items-center rounded-full bg-[#111] text-white shadow-lg shadow-brand/40 ring-4 ring-white">
                <Icon size={24} />
              </span>
            </Link>
          );
        }
        return (
          <Link
            key={href}
            href={href}
            className={`flex w-14 flex-col items-center gap-1 pt-1 text-[10.5px] transition-colors ${active ? "font-semibold text-brand" : "text-muted hover:text-ink"}`}
          >
            <Icon size={22} strokeWidth={active ? 2.3 : 1.8} />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
