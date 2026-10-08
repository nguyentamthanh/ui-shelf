"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, Heart, Lightbulb, MessageCircle, ShieldCheck, Sparkles } from "lucide-react";
import Header from "../components/Header";
import Photo from "../components/Photo";
import { notifications } from "../lib/data";
import { to } from "../lib/routes";

const icons = {
  like: { icon: Heart, bg: "bg-brand" },
  match: { icon: Sparkles, bg: "bg-[#8e7cff]" },
  message: { icon: MessageCircle, bg: "bg-sky-500" },
  view: { icon: Eye, bg: "bg-amber-500" },
  tip: { icon: Lightbulb, bg: "bg-[#8e7cff]" },
  safety: { icon: ShieldCheck, bg: "bg-[#22a861]" },
} as const;

const target: Record<string, string> = { like: "/likes", match: "/matches", message: "/matches", view: "/likes", tip: "/account", safety: "/safety" };

export default function Notifications() {
  const router = useRouter();
  const [read, setRead] = useState<number[]>([]);
  const unread = notifications.flatMap((g) => g.items).filter((i) => i.unread && !read.includes(i.id)).length;

  return (
    <div className="pb-8">
      <Header
        title="Notifications"
        right={
          <button onClick={() => setRead(notifications.flatMap((g) => g.items.map((i) => i.id)))} disabled={!unread} className="text-[12px] font-semibold text-brand disabled:text-muted">
            Read all
          </button>
        }
      />
      <div className="px-5">
        {notifications.map((g) => (
          <div key={g.group} className="mt-3">
            <p className="mb-2 text-[12px] font-semibold uppercase tracking-wider text-muted">{g.group}</p>
            <div className="space-y-2">
              {g.items.map((n) => {
                const k = icons[n.kind as keyof typeof icons];
                const isUnread = n.unread && !read.includes(n.id);
                return (
                  <button
                    key={n.id}
                    onClick={() => {
                      setRead([...read, n.id]);
                      router.push(to(target[n.kind]));
                    }}
                    className={`flex w-full items-center gap-3 rounded-2xl p-3 text-left transition ${isUnread ? "bg-brand-soft" : "bg-white shadow-sm"}`}
                  >
                    <span className="relative shrink-0">
                      {n.photo ? (
                        <Photo id={n.photo} w={100} className="size-12 rounded-full" />
                      ) : (
                        <span className="block size-12 rounded-full bg-[#f1eeff]" />
                      )}
                      <span className={`absolute -bottom-0.5 -right-0.5 grid size-5 place-items-center rounded-full border-2 border-white text-white ${k.bg}`}>
                        <k.icon size={10} fill="currentColor" />
                      </span>
                    </span>
                    <span className="flex-1">
                      <span className={`block text-[13.5px] leading-snug ${isUnread ? "font-semibold" : ""}`}>{n.text}</span>
                      <span className="text-[11.5px] text-muted">{n.time}</span>
                    </span>
                    {isUnread && <span className="size-2.5 rounded-full bg-brand" />}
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
