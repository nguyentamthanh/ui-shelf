"use client";

import { useState } from "react";
import Link from "next/link";
import { Calendar, Plus, Users } from "lucide-react";
import Header from "../components/Header";
import Photo from "../components/Photo";
import { Chip, SaveButton } from "../components/ui";
import { savedTrips, type TripStatus } from "../lib/data";
import { to } from "../lib/routes";

const collections: ("All" | TripStatus)[] = ["All", "Upcoming", "Dream Trips", "Completed", "Favorites"];

function EmptyIllustration() {
  return (
    <svg width="180" height="130" viewBox="0 0 180 130" aria-hidden>
      <circle cx="90" cy="68" r="56" fill="#eaf2ff" />
      <path d="M40 98 Q 90 60 140 98" fill="none" stroke="#3a86ff" strokeWidth="2" strokeDasharray="4 5" />
      <g transform="translate(118 30) rotate(20)">
        <path d="M0 8 L22 0 L18 8 L22 16 Z" fill="#ff8a3d" />
      </g>
      <rect x="62" y="56" width="56" height="44" rx="10" fill="#3a86ff" />
      <rect x="78" y="46" width="24" height="12" rx="4" fill="none" stroke="#1f6fe5" strokeWidth="4" />
      <rect x="62" y="72" width="56" height="5" fill="#1f6fe5" />
      <circle cx="74" cy="104" r="4" fill="#1f1f1f" />
      <circle cx="106" cy="104" r="4" fill="#1f1f1f" />
      <circle cx="40" cy="40" r="4" fill="#14b8a6" />
      <circle cx="150" cy="70" r="3" fill="#ff8a3d" />
    </svg>
  );
}

export default function Trips() {
  const [col, setCol] = useState<"All" | TripStatus>("All");
  const list = savedTrips.filter((t) => col === "All" || t.status === col);

  return (
    <div className="pb-8">
      <Header
        title="My Trips"
        back={false}
        right={
          <Link href={to("/planner")} className="grid size-10 place-items-center rounded-full bg-brand text-white shadow-md shadow-brand/30" aria-label="New trip">
            <Plus size={20} />
          </Link>
        }
      />
      <div className="no-scrollbar flex gap-2 overflow-x-auto px-5 pb-1">
        {collections.map((c) => (
          <Chip key={c} active={col === c} onClick={() => setCol(c)}>
            {c}
            <span className={`text-[11px] ${col === c ? "text-white/80" : "text-muted"}`}>
              {c === "All" ? savedTrips.length : savedTrips.filter((t) => t.status === c).length}
            </span>
          </Chip>
        ))}
      </div>

      {list.length > 0 ? (
        <div key={col} className="animate-page mt-4 grid grid-cols-2 gap-3 px-5">
          {list.map((t, i) => (
            <Link
              key={t.id}
              href={t.status === "Upcoming" && t.id === "bali" ? to("/itinerary") : `${to("/trip")}#${t.id}`}
              className={i === 0 && col === "All" ? "col-span-2" : ""}
            >
              <Photo id={t.image} w={i === 0 && col === "All" ? 800 : 400} className={`rounded-3xl ${i === 0 && col === "All" ? "h-[200px]" : "h-[210px]"}`}>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/5 to-transparent" />
                <span className="absolute left-3 top-3 rounded-full bg-white/25 px-2.5 py-1 text-[10.5px] font-semibold text-white backdrop-blur-md">{t.status}</span>
                <SaveButton initial={t.status === "Dream Trips"} className="absolute right-3 top-3 size-8" />
                <div className="absolute inset-x-3 bottom-3 text-white">
                  <p className="text-[15px] font-bold leading-tight">{t.title}</p>
                  <div className="mt-1 flex items-center gap-3 text-[11px] text-white/85">
                    <span className="flex items-center gap-1">
                      <Calendar size={11} /> {t.dates}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users size={11} /> {t.people}
                    </span>
                  </div>
                </div>
              </Photo>
            </Link>
          ))}
        </div>
      ) : (
        <div key={col} className="animate-page flex flex-col items-center px-10 pt-14 text-center">
          <EmptyIllustration />
          <p className="mt-4 text-[17px] font-bold">No favorites yet</p>
          <p className="mt-1 text-[13px] leading-relaxed text-muted">Tap the heart on any trip you love and it will live here, ready for your next escape.</p>
          <Link href={to("/home")} className="mt-6 rounded-full bg-brand px-6 py-3 text-[14px] font-semibold text-white shadow-lg shadow-brand/30 hover:bg-brand-dark">
            Explore destinations
          </Link>
        </div>
      )}
    </div>
  );
}
