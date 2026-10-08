"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, Sparkles } from "lucide-react";
import Photo from "../components/Photo";
import { ActiveDot, MatchPill } from "../components/bits";
import { personById, people } from "../lib/data";
import { useStore } from "../lib/store";
import { to } from "../lib/routes";

function EmptyHearts() {
  return (
    <svg width="170" height="130" viewBox="0 0 170 130" aria-hidden>
      <circle cx="85" cy="68" r="56" fill="#fff0f3" />
      <path d="M70 92 C 44 74, 40 60, 40 52 A 14 14 0 0 1 70 46 A 14 14 0 0 1 100 52 C 100 60, 96 74, 70 92 Z" fill="#ff5f7e" />
      <path d="M108 100 C 92 89, 90 81, 90 76 A 9 9 0 0 1 108 72 A 9 9 0 0 1 126 76 C 126 81, 124 89, 108 100 Z" fill="#8e7cff" />
      <circle cx="132" cy="38" r="5" fill="#ffb3c2" />
      <circle cx="36" cy="30" r="4" fill="#c9c0ff" />
    </svg>
  );
}

export default function Matches() {
  const matches = useStore((s) => s.matches);
  const [q, setQ] = useState("");
  const daily = personById("emma");

  const list = matches.filter((m) => personById(m.personId).name.toLowerCase().includes(q.trim().toLowerCase()));
  const newOnes = matches.filter((m) => m.messages.length === 0);

  return (
    <div className="px-5 pb-6">
      <h1 className="pt-3 font-serif text-[28px] font-semibold">Matches</h1>

      <label className="mt-3 flex items-center gap-2.5 rounded-full border border-line bg-white px-4 py-3 shadow-sm focus-within:border-brand">
        <Search size={17} className="text-muted" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search matches" className="flex-1 bg-transparent text-[14px] outline-none placeholder:text-muted" />
      </label>

      {matches.length === 0 ? (
        <div className="flex flex-col items-center pt-16 text-center">
          <EmptyHearts />
          <p className="mt-4 font-serif text-[22px] font-semibold">No matches yet</p>
          <p className="mt-1 max-w-[240px] text-[13px] text-muted">Keep discovering — your person might be one swipe away.</p>
          <Link href={to("/discover")} className="mt-6 rounded-full bg-gradient-to-r from-[#ff5f7e] to-[#8e7cff] px-6 py-3 text-[14px] font-semibold text-white shadow-lg shadow-brand/30">
            Start discovering
          </Link>
        </div>
      ) : (
        <>
          <p className="mt-5 text-[13px] font-semibold">New matches</p>
          <div className="no-scrollbar -mx-5 mt-3 flex gap-3.5 overflow-x-auto px-5">
            <Link href={to("/likes")} className="flex shrink-0 flex-col items-center gap-1.5">
              <span className="grid size-16 place-items-center rounded-full bg-gradient-to-br from-[#ff5f7e] to-[#8e7cff] text-[15px] font-bold text-white ring-4 ring-brand-soft">9+</span>
              <span className="text-[11.5px] font-medium">Likes</span>
            </Link>
            {[...newOnes.map((m) => personById(m.personId)), ...people.filter((p) => !matches.some((m) => m.personId === p.id)).slice(0, 3)].map((p) => (
              <Link key={p.id} href={`${to("/chat")}#${p.id}`} className="flex shrink-0 flex-col items-center gap-1.5">
                <span className="relative">
                  <Photo id={p.photos[0]} w={150} className="size-16 rounded-full ring-2 ring-brand ring-offset-2" />
                  {p.active && <ActiveDot className="absolute bottom-0.5 right-0.5" />}
                </span>
                <span className="text-[11.5px] font-medium">{p.name}</span>
              </Link>
            ))}
          </div>

          <Link href={`${to("/person")}#${daily.id}`} className="mt-5 flex items-center gap-3 rounded-3xl bg-gradient-to-br from-[#fff0f3] to-[#f1eeff] p-3">
            <Photo id={daily.photos[0]} w={200} className="size-16 shrink-0 rounded-2xl" />
            <div className="flex-1">
              <p className="flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-brand">
                <Sparkles size={12} /> Daily pick
              </p>
              <p className="font-serif text-[17px] font-semibold">
                {daily.name}, {daily.age}
              </p>
              <p className="text-[12px] text-muted">Shares your love of coffee &amp; travel</p>
            </div>
            <MatchPill value={daily.match} />
          </Link>

          <p className="mt-6 text-[13px] font-semibold">Messages</p>
          <div className="mt-2 divide-y divide-line">
            {list.map((m) => {
              const p = personById(m.personId);
              return (
                <Link key={m.personId} href={`${to("/chat")}#${p.id}`} className="flex items-center gap-3 py-3">
                  <span className="relative">
                    <Photo id={p.photos[0]} w={150} className="size-14 rounded-full" />
                    {p.active && <ActiveDot className="absolute bottom-0 right-0" />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[15px] font-semibold">{p.name}</p>
                    <p className={`truncate text-[13px] ${m.unread ? "font-semibold text-ink" : "text-muted"}`}>{m.last}</p>
                  </div>
                  <div className="flex flex-col items-end gap-1.5">
                    <span className="text-[11px] text-muted">{m.time}</span>
                    {m.unread > 0 && <span className="grid size-5 place-items-center rounded-full bg-brand text-[10.5px] font-bold text-white">{m.unread}</span>}
                  </div>
                </Link>
              );
            })}
            {list.length === 0 && <p className="py-8 text-center text-[13px] text-muted">No matches named “{q}”.</p>}
          </div>
        </>
      )}
    </div>
  );
}
