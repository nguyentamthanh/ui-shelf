"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, House, Plus, Search, User } from "lucide-react";
import { to } from "../lib/routes";

const tabs = [
  { href: to("/home"), label: "Home", icon: House },
  { href: to("/search"), label: "Search", icon: Search },
  { href: to("/create"), label: "Add", icon: Plus },
  { href: to("/saved"), label: "Saved", icon: Heart },
  { href: to("/profile"), label: "Profile", icon: User },
];

export const NAV_ROUTES = tabs.map((t) => t.href);

export default function BottomNav() {
  const pathname = usePathname();
  return (
    <nav className="flex shrink-0 items-start justify-around border-t border-line bg-white/90 px-2 pb-6 pt-2 backdrop-blur-xl">
      {tabs.map(({ href, label, icon: Icon }) => {
        const active = pathname === href;
        if (label === "Add") {
          return (
            <Link key={href} href={href} className="flex w-14 flex-col items-center gap-1 text-[10.5px] text-muted">
              <span
                className={`grid size-9 place-items-center rounded-full border-2 transition ${
                  active ? "border-transparent bg-gradient-to-br from-[#ff6b4a] to-[#ffa63d] text-white" : "border-brand text-brand"
                }`}
              >
                <Plus size={20} strokeWidth={2.6} />
              </span>
            </Link>
          );
        }
        return (
          <Link
            key={href}
            href={href}
            className={`flex w-14 flex-col items-center gap-1 pt-1 text-[10.5px] transition-colors ${
              active ? "font-semibold text-brand" : "text-muted hover:text-ink"
            }`}
          >
            <Icon size={22} strokeWidth={active ? 2.3 : 1.8} fill={active && label !== "Search" ? "currentColor" : "none"} fillOpacity={0.15} />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
