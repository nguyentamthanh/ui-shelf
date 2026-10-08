"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FolderHeart, House, MessageCircle, User } from "lucide-react";
import { to } from "../lib/routes";
import { useStore } from "../lib/store";

const tabs = [
  { href: to("/home"), label: "Home", icon: House },
  { href: to("/records"), label: "Records", icon: FolderHeart },
  { href: to("/messages"), label: "Messages", icon: MessageCircle },
  { href: to("/profile"), label: "Profile", icon: User },
];

export const NAV_ROUTES = [...tabs.map((t) => t.href), to("/appointments"), to("/saved"), to("/dentists"), to("/tracker")];

export default function BottomNav() {
  const pathname = usePathname();
  const unread = useStore((s) => s.threads.reduce((n, t) => n + t.unread, 0));
  return (
    <nav className="mx-3 mb-3 flex shrink-0 items-center justify-around rounded-[26px] border border-white bg-white/75 px-2 pb-2.5 pt-2 shadow-[0_8px_30px_-8px_rgba(7,90,146,0.25)] backdrop-blur-xl">
      {tabs.map(({ href, label, icon: Icon }) => {
        const active = pathname === href;
        return (
          <Link key={href} href={href} className={`relative flex w-16 flex-col items-center gap-1 text-[10.5px] transition-colors ${active ? "font-semibold text-[#075a92]" : "text-muted hover:text-ink"}`}>
            <span className={`grid size-9 place-items-center rounded-2xl transition ${active ? "bg-gradient-to-br from-[#bff7ff] to-[#8fd3ff] shadow-md shadow-[#24d4df]/30" : ""}`}>
              <Icon size={20} strokeWidth={active ? 2.3 : 1.8} />
            </span>
            {label}
            {label === "Messages" && unread > 0 && <span className="absolute right-3 top-0 grid size-4 place-items-center rounded-full bg-[#24d4df] text-[9px] font-bold text-white">{unread}</span>}
          </Link>
        );
      })}
    </nav>
  );
}
