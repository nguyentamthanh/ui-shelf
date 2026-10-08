"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Briefcase, Compass, Images, Sparkles, User } from "lucide-react";
import { to } from "../lib/routes";

const tabs = [
  { href: to("/home"), label: "Explore", icon: Compass },
  { href: to("/trips"), label: "Trips", icon: Briefcase },
  { href: to("/planner"), label: "Planner", icon: Sparkles },
  { href: to("/memories"), label: "Memories", icon: Images },
  { href: to("/profile"), label: "Profile", icon: User },
];

export const NAV_ROUTES = tabs.map((t) => t.href);

export default function BottomNav() {
  const pathname = usePathname();
  return (
    <nav className="flex shrink-0 items-start justify-around border-t border-line bg-white/90 px-2 pb-6 pt-2.5 backdrop-blur-xl">
      {tabs.map(({ href, label, icon: Icon }) => {
        const active = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            className={`flex w-14 flex-col items-center gap-1 text-[10.5px] transition-colors ${
              active ? "font-semibold text-brand" : "text-muted hover:text-ink"
            }`}
          >
            <Icon size={22} strokeWidth={active ? 2.3 : 1.8} />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
