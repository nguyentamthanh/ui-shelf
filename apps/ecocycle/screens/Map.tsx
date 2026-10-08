"use client";

import { useState } from "react";
import { ChevronRight, LocateFixed, MapPinOff, Navigation, Recycle, Search } from "lucide-react";
import Header from "../components/Header";
import FakeMap, { Pin } from "../components/FakeMap";
import { useToast } from "../components/Toast";
import { locations, locationTypeLabel, type LocationType } from "../lib/data";

const filters: { id: "all" | LocationType; label: string }[] = [
  { id: "all", label: "All" },
  { id: "recycling", label: "Recycling Center" },
  { id: "tps", label: "TPS" },
  { id: "ewaste", label: "E-Waste" },
];

const pinColor: Record<LocationType, string> = {
  recycling: "#2e7d32",
  tps: "#43a047",
  ewaste: "#e53935",
};

export default function MapPage() {
  const toast = useToast();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"all" | LocationType>("all");
  const [selectedId, setSelectedId] = useState(locations[0].id);

  const visible = locations.filter(
    (l) => (filter === "all" || l.type === filter) && l.name.toLowerCase().includes(query.trim().toLowerCase()),
  );
  const selected = visible.find((l) => l.id === selectedId) ?? visible[0];

  return (
    <div className="flex min-h-full flex-1 flex-col">
      <Header title="Drop Off Locations" />
      <div className="px-5">
        <label className="flex items-center gap-2 rounded-xl bg-[#f0f3f1] px-3.5 py-2.5">
          <Search size={18} className="text-muted" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search location..."
            className="flex-1 bg-transparent text-[13px] outline-none placeholder:text-muted"
          />
        </label>
        <div className="no-scrollbar -mx-5 mt-3 flex gap-2 overflow-x-auto px-5 pb-3">
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`shrink-0 rounded-full border px-4 py-1.5 text-[12px] font-medium transition ${
                filter === f.id ? "border-brand bg-brand text-white" : "border-line bg-white text-ink hover:border-brand/40"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="relative min-h-[380px] flex-1">
        <div className="absolute inset-0">
          <FakeMap>
            {/* user location */}
            <g transform="translate(200 220)">
              <circle r="10" fill="#1e88e5" className="pulse-ring" />
              <circle r="22" fill="#1e88e5" opacity="0.15" />
              <circle r="8" fill="#1e88e5" stroke="white" strokeWidth="3" />
            </g>
            {visible.map((l) => (
              <g key={l.id} onClick={() => setSelectedId(l.id)} className="cursor-pointer">
                <Pin x={l.x} y={l.y} color={pinColor[l.type]} scale={selected?.id === l.id ? 1.35 : 1} />
              </g>
            ))}
          </FakeMap>
        </div>

        <button
          onClick={() => toast("Centered on your location")}
          className="absolute right-4 top-4 grid size-11 place-items-center rounded-full bg-white text-ink shadow-md hover:bg-gray-50"
          aria-label="My location"
        >
          <LocateFixed size={20} />
        </button>

        <div className="absolute inset-x-4 bottom-4">
          {selected ? (
            <div key={selected.id} className="animate-pop-in rounded-2xl bg-white p-3.5 shadow-xl">
              <div className="flex gap-3">
                <div className="grid size-16 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#a5d6a7] to-[#2e7d32] text-white">
                  <Recycle size={28} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate text-[14px] font-bold">{selected.name}</p>
                    <ChevronRight size={16} className="shrink-0 text-muted" />
                  </div>
                  <p className="mt-0.5 flex items-center gap-1 text-[12px] font-medium text-brand">
                    <Navigation size={11} fill="currentColor" /> {selected.distance} • {selected.minutes} min
                    <span className="ml-1 rounded-full bg-brand-soft px-2 py-0.5 text-[10px]">{locationTypeLabel[selected.type]}</span>
                  </p>
                  <p className="mt-0.5 truncate text-[11px] text-muted">{selected.address}</p>
                </div>
              </div>
              <button
                onClick={() => toast(`Opening directions to ${selected.name}…`)}
                className="mt-3 w-full rounded-xl bg-brand py-2.5 text-[13px] font-semibold text-white hover:bg-brand-dark"
              >
                Get Directions
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3 rounded-2xl bg-white p-4 text-[13px] text-muted shadow-xl">
              <MapPinOff size={20} /> No locations match your search.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
