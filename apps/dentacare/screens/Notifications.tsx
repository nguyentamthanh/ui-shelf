"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CalendarCheck, CreditCard, Flame, MessageCircle, Tag } from "lucide-react";
import Header from "../components/Header";
import { notifications } from "../lib/data";
import { to } from "../lib/routes";

const kinds = {
  appt: { icon: CalendarCheck, bg: "from-[#d6f6ff] to-[#8fd3ff] text-[#075a92]", href: "/appointments" },
  msg: { icon: MessageCircle, bg: "from-[#d9f9ee] to-[#8be8c6] text-[#0f7a52]", href: "/messages" },
  promo: { icon: Tag, bg: "from-[#fff1c9] to-[#ffd36e] text-[#a56a00]", href: "/treatments" },
  track: { icon: Flame, bg: "from-[#ffe3cf] to-[#ffb98a] text-[#b3541b]", href: "/tracker" },
  pay: { icon: CreditCard, bg: "from-[#e6e3ff] to-[#b9b2ff] text-[#4a3fc2]", href: "/records" },
} as const;

export default function Notifications() {
  const router = useRouter();
  const [read, setRead] = useState<number[]>([1, 2].filter(() => false));
  return (
    <div className="pb-6">
      <Header title="Notifications" right={<button onClick={() => setRead(notifications.flatMap((g) => g.items.map((i) => i.id)))} className="text-[12px] font-semibold text-[#1aa7d9]">Read all</button>} />
      <div className="px-5">
        {notifications.map((g) => (
          <div key={g.group} className="mt-3">
            <p className="mb-2 text-[12px] font-bold uppercase tracking-wider text-muted">{g.group}</p>
            <div className="space-y-2.5">
              {g.items.map((n) => {
                const k = kinds[n.kind as keyof typeof kinds];
                const unread = g.group === "Today" && !read.includes(n.id);
                return (
                  <button key={n.id} onClick={() => { setRead([...read, n.id]); router.push(to(k.href)); }} className={`flex w-full items-center gap-3 rounded-3xl border p-3 text-left backdrop-blur transition hover:bg-white ${unread ? "border-[#bfeaf7] bg-white/90" : "border-white bg-white/65"}`}>
                    <span className={`grid size-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br shadow-sm ${k.bg}`}>
                      <k.icon size={20} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center justify-between gap-2">
                        <span className="truncate text-[13.5px] font-bold">{n.title}</span>
                        <span className="shrink-0 text-[11px] text-muted">{n.time}</span>
                      </span>
                      <span className="mt-0.5 block text-[12.5px] leading-snug text-muted">{n.text}</span>
                    </span>
                    {unread && <span className="size-2.5 shrink-0 rounded-full bg-[#24d4df]" />}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
