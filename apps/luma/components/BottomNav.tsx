"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, MessageCircle, Sparkles, User } from "lucide-react";
import { to } from "../lib/routes";
import { useStore } from "../lib/store";

const tabs = [
  { href: to("/discover"), label: "Discover", icon: Sparkles },
  { href: to("/likes"), label: "Likes", icon: Heart },
  { href: to("/matches"), label: "Matches", icon: MessageCircle },
  { href: to("/account"), label: "Profile", icon: User },
];

export const NAV_ROUTES = tabs.map((t) => t.href);

export default function BottomNav() {
  const pathname = usePathname();
  const unread = useStore((s) => s.matches.reduce((n, m) => n + m.unread, 0));
  return (
    <nav className="flex shrink-0 items-start justify-around border-t border-line bg-white/90 px-2 pb-6 pt-2.5 backdrop-blur-xl">
      {tabs.map(({ href, label, icon: Icon }) => {
        const active = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            className={`relative flex w-16 flex-col items-center gap-1 text-[10.5px] transition-colors ${active ? "font-semibold text-brand" : "text-muted hover:text-ink"}`}
          >
            <Icon size={22} strokeWidth={active ? 2.3 : 1.8} fill={active ? "currentColor" : "none"} fillOpacity={0.15} />
            {label}
            {label === "Matches" && unread > 0 && (
              <span className="absolute right-3 -top-1 grid min-w-4 place-items-center rounded-full bg-brand px-1 text-[9px] font-bold text-white">{unread}</span>
            )}
          </Link>
        );
      })}
    </nav>
  );
}
