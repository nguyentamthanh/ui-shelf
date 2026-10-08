"use client";

import Link from "next/link";
import { ChevronRight, Crown, LogOut, Pencil, Settings, ShieldCheck, SlidersHorizontal, UserRound } from "lucide-react";
import Photo from "../components/Photo";
import { Verified } from "../components/bits";
import { useToast } from "../components/Toast";
import { me } from "../lib/data";
import { useStore } from "../lib/store";
import { to } from "../lib/routes";

export default function Account() {
  const toast = useToast();
  const premium = useStore((s) => s.premium);

  const menu = [
    { icon: UserRound, label: "Edit profile", href: "/edit" },
    { icon: SlidersHorizontal, label: "Preferences", href: "/preferences" },
    { icon: Crown, label: "Subscription", href: "/premium", tag: premium ? "Premium" : "Free" },
    { icon: ShieldCheck, label: "Safety & trust", href: "/safety" },
    { icon: Settings, label: "Settings" },
  ];

  return (
    <div className="px-5 pb-8">
      <div className="flex flex-col items-center pt-5 text-center">
        <div className="relative rounded-full bg-gradient-to-br from-[#ff5f7e] to-[#8e7cff] p-[3px]">
          <Photo id={me.avatar} w={300} className="size-28 rounded-full border-4 border-white" />
          <Link href={to("/edit")} className="absolute bottom-0 right-0 grid size-9 place-items-center rounded-full border-2 border-white bg-brand text-white" aria-label="Edit profile">
            <Pencil size={14} />
          </Link>
        </div>
        <h1 className="mt-3 flex items-center gap-1.5 font-serif text-[26px] font-semibold">
          {me.name}, {me.age} {me.verified && <Verified size={20} />}
        </h1>
        <p className="text-[13px] text-muted">{me.city}</p>
      </div>

      <div className="mt-5 rounded-3xl bg-white p-4 shadow-sm">
        <div className="flex items-center justify-between text-[13px]">
          <span className="font-semibold">Profile completion</span>
          <span className="font-bold text-brand">{me.completion}%</span>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#f1e6ea]">
          <div className="h-full rounded-full bg-gradient-to-r from-[#ff5f7e] to-[#8e7cff]" style={{ width: `${me.completion}%` }} />
        </div>
        <p className="mt-2 text-[12px] text-muted">Add one more prompt to reach 100%</p>
      </div>

      <div className="mt-4 divide-y divide-line rounded-3xl bg-white px-4 shadow-sm">
        {menu.map(({ icon: Icon, label, href, tag }) => {
          const inner = (
            <>
              <span className="grid size-10 place-items-center rounded-xl bg-brand-soft text-brand">
                <Icon size={18} />
              </span>
              <span className="flex-1 text-[14.5px] font-medium">{label}</span>
              {tag && <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${tag === "Premium" ? "bg-gradient-to-r from-[#ff5f7e] to-[#8e7cff] text-white" : "bg-[#f6f2f0] text-muted"}`}>{tag}</span>}
              <ChevronRight size={18} className="text-muted" />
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
      </div>

      <Link href={to("/welcome")} className="mt-4 flex items-center gap-3 rounded-3xl bg-white px-4 py-3 text-[14.5px] font-semibold text-rose-500 shadow-sm hover:bg-rose-50">
        <span className="grid size-10 place-items-center rounded-xl bg-rose-50">
          <LogOut size={18} />
        </span>
        Log out
      </Link>
    </div>
  );
}
