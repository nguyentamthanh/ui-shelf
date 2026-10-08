"use client";

import { useState } from "react";
import Link from "next/link";
import { Crown, Lock } from "lucide-react";
import Photo from "../components/Photo";
import { Chip } from "../components/ui";
import { MatchPill } from "../components/bits";
import { people, type Person } from "../lib/data";
import { useStore } from "../lib/store";
import { to } from "../lib/routes";

const filters = ["Newest", "Nearby", "High compatibility"] as const;

export default function Likes() {
  const premium = useStore((s) => s.premium);
  const [f, setF] = useState<(typeof filters)[number]>("Newest");

  const base = people.filter((p) => p.likesYou);
  // pad the list so the grid feels full
  const all: Person[] = [...base, ...people.filter((p) => !p.likesYou)].slice(0, 6);
  const list = [...all].sort((a, b) => (f === "Nearby" ? a.km - b.km : f === "High compatibility" ? b.match - a.match : 0));

  return (
    <div className="px-5 pb-6">
      <div className="flex items-end justify-between pt-3">
        <div>
          <h1 className="font-serif text-[28px] font-semibold">Likes You</h1>
          <p className="text-[13px] text-muted">{all.length} people like you</p>
        </div>
        {premium && (
          <span className="mb-1 flex items-center gap-1 rounded-full bg-gradient-to-r from-[#ff5f7e] to-[#8e7cff] px-3 py-1 text-[11px] font-bold text-white">
            <Crown size={12} /> Premium
          </span>
        )}
      </div>

      <div className="no-scrollbar -mx-5 mt-4 flex gap-2 overflow-x-auto px-5">
        {filters.map((x) => (
          <Chip key={x} active={f === x} onClick={() => setF(x)} className="py-1.5">
            {x}
          </Chip>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        {list.map((p) => {
          const locked = !premium;
          const card = (
            <Photo id={p.photos[0]} w={400} tone="dark" className="aspect-[3/4] rounded-3xl shadow-lg shadow-black/10">
              <div className={locked ? "absolute inset-0 backdrop-blur-xl" : ""} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/5" />
              {locked ? (
                <div className="absolute inset-0 grid place-items-center">
                  <span className="grid size-11 place-items-center rounded-full bg-white/30 text-white backdrop-blur-md">
                    <Lock size={19} />
                  </span>
                </div>
              ) : (
                <div className="absolute right-2.5 top-2.5">
                  <MatchPill value={p.match} light />
                </div>
              )}
              <div className="absolute inset-x-3 bottom-3 text-white">
                <p className="font-serif text-[18px] font-semibold leading-tight">{locked ? `${p.name.charAt(0)}•••, ${p.age}` : `${p.name}, ${p.age}`}</p>
                <p className="text-[11.5px] text-white/85">{p.km} km away</p>
              </div>
            </Photo>
          );
          return locked ? (
            <Link key={p.id} href={to("/premium")}>
              {card}
            </Link>
          ) : (
            <Link key={p.id} href={`${to("/person")}#${p.id}`}>
              {card}
            </Link>
          );
        })}
      </div>

      {!premium && (
        <div className="mt-5 overflow-hidden rounded-3xl bg-gradient-to-br from-[#ff5f7e] to-[#8e7cff] p-5 text-white shadow-xl shadow-brand/30">
          <p className="flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-wider text-white/85">
            <Crown size={13} /> Luma Premium
          </p>
          <p className="mt-1 font-serif text-[22px] font-semibold leading-tight">See everyone who likes you</p>
          <p className="mt-1 text-[12.5px] text-white/85">Match instantly and skip the guessing.</p>
          <Link href={to("/premium")} className="mt-4 inline-flex rounded-full bg-white px-5 py-2.5 text-[13.5px] font-semibold text-brand">
            Upgrade to see
          </Link>
        </div>
      )}
    </div>
  );
}
