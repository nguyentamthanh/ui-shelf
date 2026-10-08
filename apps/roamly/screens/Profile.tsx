"use client";

import { useState } from "react";
import Link from "next/link";
import { Bell, ChevronRight, CircleQuestionMark, LogOut, Settings, SlidersHorizontal, UserRound, Wallet } from "lucide-react";
import Photo from "../components/Photo";
import { useToast } from "../components/Toast";
import { P, memories, savedTrips, user } from "../lib/data";
import { to } from "../lib/routes";

const grids = {
  Trips: savedTrips.map((t) => t.image),
  Saved: [P.maldives, P.lofoten, P.venice, P.cappadocia, P.santoriniTown, P.amsterdam],
  Memories: memories.flatMap((m) => m.photos).slice(0, 9),
};

type Tab = keyof typeof grids;

const settings = [
  { icon: Bell, label: "Notifications" },
  { icon: SlidersHorizontal, label: "Travel preferences", href: "/preferences" },
  { icon: Wallet, label: "Budget tracker", href: "/budget" },
  { icon: UserRound, label: "Account" },
  { icon: CircleQuestionMark, label: "Help & Support" },
];

export default function Profile() {
  const toast = useToast();
  const [tab, setTab] = useState<Tab>("Trips");

  return (
    <div className="px-5 pb-8">
      <div className="flex justify-end pt-2">
        <button onClick={() => toast("Settings coming soon")} className="grid size-10 place-items-center rounded-full hover:bg-gray-100" aria-label="Settings">
          <Settings size={21} />
        </button>
      </div>

      <div className="flex flex-col items-center text-center">
        <div className="rounded-full bg-gradient-to-br from-brand via-[#14b8a6] to-[#ff8a3d] p-[3px]">
          <Photo id={user.avatar} w={300} className="size-24 rounded-full border-4 border-white" />
        </div>
        <h1 className="mt-3 text-[21px] font-bold tracking-tight">{user.name}</h1>
        <p className="text-[12.5px] text-muted">{user.handle}</p>
        <p className="mt-1 text-[13px]">{user.bio}</p>
      </div>

      <div className="mt-5 grid grid-cols-4 rounded-3xl border border-line bg-white py-3.5 text-center shadow-sm">
        {[
          [user.stats.trips, "Trips"],
          [user.stats.countries, "Countries"],
          [user.stats.saved, "Saved"],
          [user.stats.followers, "Followers"],
        ].map(([v, l], i) => (
          <div key={l} className={i > 0 ? "border-l border-line" : ""}>
            <p className="text-[18px] font-bold">{v}</p>
            <p className="text-[11px] text-muted">{l}</p>
          </div>
        ))}
      </div>

      <div className="mt-4 flex gap-2">
        <button onClick={() => toast("Edit profile coming soon")} className="flex-1 rounded-full bg-brand py-2.5 text-[13.5px] font-semibold text-white hover:bg-brand-dark">
          Edit profile
        </button>
        <button onClick={() => toast("Profile link copied")} className="flex-1 rounded-full border border-line bg-white py-2.5 text-[13.5px] font-semibold hover:border-brand/40">
          Share profile
        </button>
      </div>

      <div className="mt-6 flex border-b border-line">
        {(Object.keys(grids) as Tab[]).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`-mb-px flex-1 border-b-2 pb-2.5 text-[13.5px] font-semibold transition ${tab === t ? "border-brand text-brand" : "border-transparent text-muted"}`}
          >
            {t}
          </button>
        ))}
      </div>
      <div key={tab} className="animate-page mt-3 grid grid-cols-3 gap-1.5">
        {grids[tab].slice(0, 6).map((p) => (
          <Photo key={p} id={p} w={300} className="aspect-square rounded-xl" />
        ))}
      </div>

      <div className="mt-6 divide-y divide-line rounded-3xl border border-line bg-white px-4">
        {settings.map(({ icon: Icon, label, href }) => {
          const inner = (
            <>
              <span className="grid size-9 place-items-center rounded-xl bg-[#f3f4f6]">
                <Icon size={18} />
              </span>
              <span className="flex-1 text-[14px] font-medium">{label}</span>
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

      <Link
        href={to("/welcome")}
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-rose-50 py-3.5 text-[14px] font-semibold text-rose-500 hover:bg-rose-100"
      >
        <LogOut size={18} /> Log out
      </Link>
    </div>
  );
}
