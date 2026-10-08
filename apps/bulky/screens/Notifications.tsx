"use client";

import { useRouter } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { LogoMark } from "../components/Logo";
import { notificationsConcepts } from "../lib/data";

/** Concept of Bulky's push notifications. */
export default function Notifications() {
  const router = useRouter();
  return (
    <div className="flex min-h-full flex-col bg-[#f6f6f6] px-4 pb-10">
      <div className="flex h-14 items-center md:mt-11">
        <button onClick={() => router.back()} className="-ml-1 grid size-10 place-items-center rounded-full hover:bg-black/5" aria-label="Back">
          <ChevronLeft size={24} />
        </button>
      </div>
      <h1 className="px-1 text-[28px] font-extrabold tracking-tight">Push notifications</h1>
      <p className="mt-1 px-1 text-[13px] text-muted">A few ways Bulky keeps you on track.</p>

      <div className="mt-6 space-y-3">
        {notificationsConcepts.map((n, i) => (
          <div key={n.title} className="animate-pop-in flex items-start gap-3 rounded-3xl border border-line bg-white p-4 shadow-sm" style={{ animationDelay: `${i * 90}ms`, animationFillMode: "backwards" }}>
            <LogoMark size={36} />
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between">
                <p className="text-[12px] font-bold uppercase tracking-wide text-muted">{n.app}</p>
                <p className="text-[11.5px] text-muted">{n.time}</p>
              </div>
              <p className="mt-1 text-[14.5px] font-semibold leading-snug">
                {n.title} {n.emoji}
              </p>
              <p className="mt-0.5 text-[13px] leading-snug text-muted">{n.body}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
