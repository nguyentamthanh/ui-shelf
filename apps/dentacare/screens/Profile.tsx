"use client";

import Link from "next/link";
import { Bell, CalendarDays, ChevronRight, CreditCard, Crown, Heart, CircleQuestionMark, LogOut, Palette, ShieldCheck, HeartPulse } from "lucide-react";
import Photo from "../components/Photo";
import { Card } from "../components/ui";
import { useToast } from "../components/Toast";
import { user } from "../lib/data";
import { useStore } from "../lib/store";
import { to } from "../lib/routes";

export default function Profile() {
  const toast = useToast();
  const upcoming = useStore((s) => s.appointments.filter((a) => a.status === "Upcoming").length);

  const groups: { title: string; rows: { icon: typeof Bell; label: string; href?: string; tag?: string }[] }[] = [
    { title: "My care", rows: [
      { icon: CalendarDays, label: "Appointments", href: "/appointments", tag: `${upcoming} upcoming` },
      { icon: Heart, label: "Saved dentists & treatments", href: "/saved" },
      { icon: HeartPulse, label: "Oral health tracker", href: "/tracker" },
    ] },
    { title: "Account", rows: [
      { icon: Bell, label: "Notifications", href: "/notifications" },
      { icon: CreditCard, label: "Payment methods" },
      { icon: ShieldCheck, label: "Privacy & security" },
    ] },
    { title: "More", rows: [
      { icon: Palette, label: "Design system", href: "/design" },
      { icon: CircleQuestionMark, label: "Help & support" },
    ] },
  ];

  return (
    <div className="px-5 pb-4">
      <div className="flex flex-col items-center pt-4 text-center">
        <div className="rounded-full bg-gradient-to-br from-[#24d4df] to-[#3ba5ff] p-[3px] shadow-lg shadow-[#24d4df]/30">
          <Photo id={user.photo} w={300} className="size-24 rounded-full border-4 border-white" />
        </div>
        <h1 className="mt-3 text-[22px] font-extrabold tracking-tight">{user.name}</h1>
        <p className="text-[12.5px] text-muted">{user.email}</p>
        <span className="mt-2 flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#fff1c9] to-[#ffe08a] px-3.5 py-1.5 text-[12px] font-bold text-[#8a5a00]">
          <Crown size={13} fill="currentColor" /> {user.member}
        </span>
      </div>

      {groups.map((g) => (
        <div key={g.title} className="mt-5">
          <p className="mb-2 text-[12px] font-bold uppercase tracking-wider text-muted">{g.title}</p>
          <Card className="divide-y divide-[#e3f1fa] px-4">
            {g.rows.map(({ icon: Icon, label, href, tag }) => {
              const inner = (
                <>
                  <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-[#d6f6ff] to-[#9fdcf7] text-[#075a92]">
                    <Icon size={17} />
                  </span>
                  <span className="flex-1 text-[14px] font-medium">{label}</span>
                  {tag && <span className="rounded-full bg-[#e0f3ff] px-2.5 py-0.5 text-[11px] font-bold text-[#0b7bc0]">{tag}</span>}
                  <ChevronRight size={17} className="text-muted" />
                </>
              );
              return href ? (
                <Link key={label} href={to(href)} className="flex items-center gap-3 py-3">
                  {inner}
                </Link>
              ) : (
                <button key={label} onClick={() => toast(`${label} — coming soon`)} className="flex w-full items-center gap-3 py-3 text-left">
                  {inner}
                </button>
              );
            })}
          </Card>
        </div>
      ))}

      <Link href={to("/welcome")} className="mt-5 flex items-center gap-3 rounded-3xl border border-white bg-white/70 px-4 py-3 text-[14px] font-semibold text-[#e5485e] backdrop-blur hover:bg-[#fff1f3]">
        <span className="grid size-9 place-items-center rounded-xl bg-[#ffe6e8]">
          <LogOut size={17} />
        </span>
        Log out
      </Link>
    </div>
  );
}
