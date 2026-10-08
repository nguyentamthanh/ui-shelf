"use client";

import { useState } from "react";
import { Check, Gem, Landmark, MapPin, Martini, Plus, Search, ShoppingBag, Coffee, Utensils, LayoutGrid } from "lucide-react";
import Header from "../components/Header";
import Photo from "../components/Photo";
import { Chip, Rating } from "../components/ui";
import { useToast } from "../components/Toast";
import { places, type PlaceType } from "../lib/data";

const filters: { id: "All" | PlaceType; icon: typeof Gem }[] = [
  { id: "All", icon: LayoutGrid },
  { id: "Attractions", icon: Landmark },
  { id: "Restaurants", icon: Utensils },
  { id: "Cafes", icon: Coffee },
  { id: "Hidden gems", icon: Gem },
  { id: "Shopping", icon: ShoppingBag },
  { id: "Nightlife", icon: Martini },
];

export default function Places() {
  const toast = useToast();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"All" | PlaceType>("All");
  const [added, setAdded] = useState<number[]>([2]);

  const q = query.trim().toLowerCase();
  const list = places.filter(
    (p) => (filter === "All" || p.type === filter) && (!q || `${p.name} ${p.area}`.toLowerCase().includes(q)),
  );

  return (
    <div className="pb-8">
      <Header title="Explore Places" subtitle="Bali, Indonesia" />
      <div className="px-5">
        <label className="flex items-center gap-3 rounded-full border border-line bg-white px-4 py-3 shadow-sm focus-within:border-brand">
          <Search size={18} className="text-muted" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search places, restaurants…"
            className="flex-1 bg-transparent text-[14px] outline-none placeholder:text-muted"
          />
        </label>
      </div>
      <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto px-5 pb-1">
        {filters.map(({ id, icon: Icon }) => (
          <Chip key={id} active={filter === id} onClick={() => setFilter(id)}>
            <Icon size={14} /> {id}
          </Chip>
        ))}
      </div>

      <div className="mt-4 space-y-3 px-5">
        {list.map((p) => {
          const isAdded = added.includes(p.id);
          return (
            <div key={p.id} className="flex gap-3 rounded-3xl border border-line bg-white p-2.5 shadow-sm">
              <Photo id={p.image} w={300} className="h-[104px] w-[112px] shrink-0 rounded-2xl" />
              <div className="flex min-w-0 flex-1 flex-col py-1 pr-1">
                <p className="text-[14.5px] font-bold leading-tight">{p.name}</p>
                <p className="mt-1 flex items-center gap-1 text-[11.5px] text-muted">
                  <MapPin size={11} /> {p.area}
                </p>
                <div className="mt-1 flex items-center gap-2">
                  <Rating value={p.rating} />
                  <span className="text-[11.5px] text-muted">· {p.type.replace(/s$/, "")} · {p.price}</span>
                </div>
                <button
                  onClick={() => {
                    setAdded((a) => (isAdded ? a.filter((x) => x !== p.id) : [...a, p.id]));
                    toast(isAdded ? "Removed from Bali Adventure" : "Added to Bali Adventure");
                  }}
                  className={`mt-auto flex w-fit items-center gap-1 rounded-full px-3 py-1.5 text-[11.5px] font-semibold transition ${
                    isAdded ? "bg-brand text-white" : "bg-brand-soft text-brand hover:bg-brand/15"
                  }`}
                >
                  {isAdded ? <Check size={13} strokeWidth={3} /> : <Plus size={13} strokeWidth={3} />}
                  {isAdded ? "Added to trip" : "Add to trip"}
                </button>
              </div>
            </div>
          );
        })}
        {list.length === 0 && <p className="py-12 text-center text-[13px] text-muted">No places found. Try another filter.</p>}
      </div>
    </div>
  );
}
