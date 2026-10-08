"use client";

import { useState } from "react";
import { ChevronDown, List, Map as MapIcon, MapPin, Search } from "lucide-react";
import DentistCard from "../components/DentistCard";
import Header from "../components/Header";
import Photo from "../components/Photo";
import { Chip } from "../components/ui";
import { dentists } from "../lib/data";
import { to } from "../lib/routes";
import Link from "next/link";

const specs = ["All", "General", "Orthodontist", "Cosmetic", "Implant", "Pediatric"];

export default function Dentists() {
  const [q, setQ] = useState("");
  const [spec, setSpec] = useState("All");
  const [view, setView] = useState<"list" | "map">("list");

  const query = q.trim().toLowerCase();
  const list = dentists.filter((d) => (spec === "All" || d.specialty.toLowerCase().includes(spec.toLowerCase())) && (!query || `${d.name} ${d.specialty} ${d.clinic}`.toLowerCase().includes(query)));

  return (
    <div className="pb-4">
      <Header title="Find a Dentist" back={false} />
      <div className="px-5">
        <label className="flex items-center gap-2.5 rounded-full border border-white bg-white/75 px-4 py-3 shadow-sm backdrop-blur focus-within:border-[#24d4df]">
          <Search size={17} className="text-muted" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search dentist or clinic" className="flex-1 bg-transparent text-[14px] outline-none placeholder:text-[#9fb3c3]" />
        </label>
        <div className="mt-3 flex items-center justify-between">
          <button className="flex items-center gap-1.5 rounded-full border border-white bg-white/75 px-3.5 py-2 text-[13px] font-semibold backdrop-blur">
            <MapPin size={14} className="text-[#1aa7d9]" /> New York, NY <ChevronDown size={14} />
          </button>
          <div className="flex rounded-full border border-white bg-white/75 p-1 backdrop-blur">
            {(["list", "map"] as const).map((v) => (
              <button key={v} onClick={() => setView(v)} aria-label={`${v} view`} className={`grid size-8 place-items-center rounded-full transition ${view === v ? "bg-gradient-to-br from-[#24d4df] to-[#3ba5ff] text-white" : "text-muted"}`}>
                {v === "list" ? <List size={16} /> : <MapIcon size={16} />}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto px-5 pb-1">
        {specs.map((s) => (
          <Chip key={s} active={spec === s} onClick={() => setSpec(s)} className="py-1.5">
            {s}
          </Chip>
        ))}
      </div>

      {view === "map" ? (
        <div className="animate-page px-5 pt-3">
          <div className="relative h-[330px] overflow-hidden rounded-[28px] border border-white bg-[#dff1fb] shadow-inner">
            <svg viewBox="0 0 320 330" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden>
              <rect width="320" height="330" fill="#e6f4fb" />
              <path d="M0 90 H320 M0 210 H320 M90 0 V330 M230 0 V330" stroke="#fff" strokeWidth="9" />
              <path d="M0 40 L320 280" stroke="#fff" strokeWidth="6" />
              <rect x="100" y="100" width="120" height="100" rx="16" fill="#d3ecda" opacity="0.7" />
            </svg>
            {list.map((d, i) => {
              const pos = [[70, 120], [190, 80], [250, 190], [110, 250], [180, 160]][i % 5];
              return (
                <Link key={d.id} href={`${to("/dentist")}#${d.id}`} className="absolute -translate-x-1/2 -translate-y-full" style={{ left: pos[0], top: pos[1] }}>
                  <span className="flex items-center gap-1 rounded-full bg-white px-2 py-1 text-[11px] font-bold text-[#075a92] shadow-lg">
                    <Photo id={d.photo} w={60} className="size-5 rounded-full" /> ${d.price}
                  </span>
                  <span className="mx-auto block size-2.5 rounded-full bg-[#24d4df] ring-4 ring-[#24d4df]/30" />
                </Link>
              );
            })}
          </div>
        </div>
      ) : (
        <div key={`${spec}${query}`} className="animate-page mt-3 space-y-3 px-5">
          {list.map((d) => (
            <DentistCard key={d.id} d={d} />
          ))}
          {list.length === 0 && <p className="py-12 text-center text-[13px] text-muted">No dentists match your search.</p>}
        </div>
      )}
    </div>
  );
}
