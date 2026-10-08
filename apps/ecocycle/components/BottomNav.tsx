"use client";

import { to } from "../lib/routes";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { HistoryIcon, House, MapPin, User } from "lucide-react";

const tabs = [
  { href: to("/home"), label: "Home", icon: House },
  { href: to("/history"), label: "History", icon: HistoryIcon },
  { href: to("/map"), label: "Map", icon: MapPin },
  { href: to("/profile"), label: "Profile", icon: User },
];

export const NAV_ROUTES = tabs.map((t) => t.href);

export default function BottomNav() {
  const pathname = usePathname();
  return (
    <nav className="flex shrink-0 items-start justify-around border-t border-line bg-white px-2 pb-6 pt-2.5">
      {tabs.map(({ href, label, icon: Icon }) => {
        const active = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            className={`flex w-16 flex-col items-center gap-1 text-[11px] transition-colors ${
              active ? "font-semibold text-brand" : "text-muted hover:text-ink"
            }`}
          >
            <Icon
              size={22}
              strokeWidth={active ? 2.4 : 1.8}
              fill={active && label !== "History" ? "currentColor" : "none"}
              fillOpacity={active ? 0.15 : 0}
            />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
