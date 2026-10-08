"use client";

import Link from "next/link";
import { BadgeCheck, Heart, MapPin, Star } from "lucide-react";
import Photo from "./Photo";
import { actions, useStore } from "../lib/store";
import { to } from "../lib/routes";
import type { Dentist } from "../lib/data";

export function SaveHeart({ id, kind = "dentist", className = "" }: { id: string; kind?: "dentist" | "treatment"; className?: string }) {
  const saved = useStore((s) => (kind === "dentist" ? s.savedDentists : s.savedTreatments).includes(id));
  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        kind === "dentist" ? actions.toggleDentist(id) : actions.toggleTreatment(id);
      }}
      aria-label={saved ? "Unsave" : "Save"}
      className={`grid size-9 place-items-center rounded-full border border-white bg-white/80 shadow-sm backdrop-blur transition active:scale-90 ${className}`}
    >
      <Heart size={17} className={saved ? "fill-[#ff6b8a] text-[#ff6b8a]" : "text-[#075a92]"} />
    </button>
  );
}

export default function DentistCard({ d, compact }: { d: Dentist; compact?: boolean }) {
  if (compact) {
    return (
      <Link href={`${to("/dentist")}#${d.id}`} className="block w-[150px] shrink-0 rounded-3xl border border-white bg-white/75 p-2.5 shadow-[0_8px_30px_-12px_rgba(7,90,146,0.25)] backdrop-blur-xl">
        <Photo id={d.photo} w={300} className="aspect-square rounded-2xl" />
        <p className="mt-2 flex items-center gap-1 truncate text-[13px] font-bold">
          {d.name} {d.verified && <BadgeCheck size={14} className="shrink-0 fill-[#24a7f0] text-white" />}
        </p>
        <p className="truncate text-[11px] text-muted">{d.specialty}</p>
        <p className="mt-1 flex items-center gap-1 text-[11.5px] font-semibold">
          <Star size={12} className="fill-amber-400 text-amber-400" /> {d.rating} <span className="font-normal text-muted">· {d.km} km</span>
        </p>
      </Link>
    );
  }
  return (
    <Link href={`${to("/dentist")}#${d.id}`} className="flex gap-3 rounded-3xl border border-white bg-white/75 p-3 shadow-[0_8px_30px_-12px_rgba(7,90,146,0.25)] backdrop-blur-xl transition hover:bg-white">
      <Photo id={d.photo} w={300} className="size-[88px] shrink-0 rounded-2xl" />
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <p className="flex items-center gap-1 truncate text-[15px] font-bold">
            {d.name} {d.verified && <BadgeCheck size={15} className="shrink-0 fill-[#24a7f0] text-white" />}
          </p>
          <SaveHeart id={d.id} className="-mr-1 -mt-1 size-8 shrink-0" />
        </div>
        <p className="text-[12px] text-muted">{d.specialty}</p>
        <p className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[11.5px]">
          <span className="flex items-center gap-1 font-semibold">
            <Star size={12} className="fill-amber-400 text-amber-400" /> {d.rating} <span className="font-normal text-muted">({d.reviews})</span>
          </span>
          <span className="text-muted">{d.years} yrs</span>
          <span className="flex items-center gap-0.5 text-muted">
            <MapPin size={11} /> {d.km} km
          </span>
        </p>
        <div className="mt-1.5 flex items-center justify-between">
          <span className="rounded-full bg-[#e0f3ff] px-2.5 py-1 text-[11px] font-semibold text-[#0b7bc0]">{d.next}</span>
          <span className="text-[13px] font-extrabold text-[#075a92]">${d.price}</span>
        </div>
      </div>
    </Link>
  );
}
