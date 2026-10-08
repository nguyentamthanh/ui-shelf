"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Calendar, ChevronLeft, ChevronRight, Landmark, Leaf, Share2, Sun, Umbrella, Utensils, Wallet } from "lucide-react";
import MiniMap from "../components/MiniMap";
import Photo from "../components/Photo";
import { Meta, Rating, SaveButton, SectionTitle } from "../components/ui";
import { useToast } from "../components/Toast";
import { P, destById, places, type Destination } from "../lib/data";
import { to } from "../lib/routes";

const highlights = [
  { label: "Beaches", icon: Umbrella, color: "#3a86ff" },
  { label: "Temples", icon: Landmark, color: "#ff8a3d" },
  { label: "Nature", icon: Leaf, color: "#14b8a6" },
  { label: "Cuisine", icon: Utensils, color: "#8b5cf6" },
];

const extraShots = [P.riceTerrace, P.nusaPenida, P.baliGate];

export default function TripDetails() {
  const router = useRouter();
  const toast = useToast();
  const [dest, setDest] = useState<Destination>(destById("bali"));
  const [shot, setShot] = useState(0);
  const [saved, setSaved] = useState(false);

  // Deep link: /trip#santorini
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) setDest(destById(id));
  }, []);

  const shots = [dest.image, ...extraShots.filter((s) => s !== dest.image)];
  const attractions = places.filter((p) => p.type === "Attractions" || p.type === "Hidden gems").slice(0, 4);
  const restaurants = places.filter((p) => p.type === "Restaurants" || p.type === "Cafes");

  return (
    <div className="relative">
      {/* hero carousel */}
      <div className="relative h-[360px]">
        {shots.map((s, i) => (
          <Photo
            key={s}
            id={s}
            w={900}
            tone="dark"
            className={`absolute! inset-0 transition-opacity duration-500 ${i === shot ? "opacity-100" : "opacity-0"}`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/30" />
        <div className="absolute inset-x-4 top-4 flex justify-between md:top-12">
          <button onClick={() => router.back()} className="grid size-10 place-items-center rounded-full bg-white/25 text-white backdrop-blur-md" aria-label="Back">
            <ChevronLeft size={22} />
          </button>
          <button onClick={() => toast("Share link copied")} className="grid size-10 place-items-center rounded-full bg-white/25 text-white backdrop-blur-md" aria-label="Share">
            <Share2 size={18} />
          </button>
        </div>
        <button
          onClick={() => setShot((shot + 1) % shots.length)}
          className="absolute right-4 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full bg-white/25 text-white backdrop-blur-md"
          aria-label="Next photo"
        >
          <ChevronRight size={18} />
        </button>
        <div className="absolute bottom-10 left-1/2 flex -translate-x-1/2 gap-1.5">
          {shots.map((s, i) => (
            <button key={s} onClick={() => setShot(i)} aria-label={`Photo ${i + 1}`} className={`h-1.5 rounded-full transition-all ${i === shot ? "w-5 bg-white" : "w-1.5 bg-white/60"}`} />
          ))}
        </div>
      </div>

      <div className="relative -mt-6 rounded-t-[28px] bg-[#fafaf8] px-5 pt-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h1 className="text-[26px] font-extrabold leading-tight tracking-tight">
              {dest.name}, {dest.country}
            </h1>
            <p className="mt-1 text-[13px] text-muted">Island paradise of culture &amp; nature</p>
            <div className="mt-2">
              <Rating value={dest.rating} reviews={`${dest.reviews} reviews`} />
            </div>
          </div>
          <SaveButton className="size-11 bg-brand-soft! text-brand!" />
        </div>

        <div className="mt-5 grid grid-cols-3 gap-2">
          <div className="rounded-2xl border border-line bg-white p-3 text-center">
            <Sun size={18} className="mx-auto text-[#ff8a3d]" />
            <p className="mt-1 text-[15px] font-bold">27°C</p>
            <p className="text-[11px] text-muted">Sunny</p>
          </div>
          <Link href={to("/budget")} className="rounded-2xl border border-line bg-white p-3 text-center hover:border-brand/40">
            <Wallet size={18} className="mx-auto text-brand" />
            <p className="mt-1 text-[15px] font-bold">{dest.budget}</p>
            <p className="text-[11px] text-muted">Est. budget</p>
          </Link>
          <div className="rounded-2xl border border-line bg-white p-3 text-center">
            <Calendar size={18} className="mx-auto text-[#14b8a6]" />
            <p className="mt-1 text-[15px] font-bold">{dest.days} Days</p>
            <p className="text-[11px] text-muted">Duration</p>
          </div>
        </div>

        <p className="mt-5 text-[13.5px] leading-relaxed text-ink/80">
          Emerald rice terraces, cliff-top temples and turquoise coves — {dest.name} blends slow mornings with big adventures. Best
          visited April to October.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <Meta>{dest.tag}</Meta>
          <Meta>Family Friendly</Meta>
          <Meta>Mid-range</Meta>
        </div>

        <div className="mt-6">
          <SectionTitle title="Map" action="Open itinerary" onAction={() => router.push(to("/itinerary"))} />
          <MiniMap className="mt-3 h-[150px]" label={dest.name} />
        </div>

        <div className="mt-6">
          <SectionTitle title="Trip highlights" />
          <div className="mt-3 grid grid-cols-4 gap-2">
            {highlights.map(({ label, icon: Icon, color }) => (
              <div key={label} className="flex flex-col items-center gap-1.5">
                <span className="grid size-14 place-items-center rounded-2xl" style={{ backgroundColor: `${color}1a`, color }}>
                  <Icon size={22} />
                </span>
                <span className="text-[11.5px] font-medium">{label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6">
          <SectionTitle title="Top attractions" action="See all" onAction={() => router.push(to("/places"))} />
        </div>
      </div>
      <div className="no-scrollbar mt-3 flex gap-3 overflow-x-auto px-5">
        {attractions.map((a) => (
          <div key={a.id} className="w-[170px] shrink-0">
            <Photo id={a.image} w={400} className="h-[120px] rounded-2xl" />
            <p className="mt-2 text-[13px] font-semibold leading-tight">{a.name}</p>
            <div className="mt-0.5">
              <Rating value={a.rating} />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 px-5">
        <SectionTitle title="Recommended restaurants" />
        <div className="mt-3 space-y-3">
          {restaurants.map((r) => (
            <div key={r.id} className="flex items-center gap-3 rounded-2xl border border-line bg-white p-2.5">
              <Photo id={r.image} w={200} className="size-16 shrink-0 rounded-xl" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[14px] font-semibold">{r.name}</p>
                <p className="text-[12px] text-muted">
                  {r.type.replace(/s$/, "")} · {r.area} · {r.price}
                </p>
                <Rating value={r.rating} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* sticky CTA */}
      <div className="sticky bottom-0 mt-6 flex gap-3 border-t border-line bg-white/85 px-5 pb-7 pt-3 backdrop-blur-xl">
        <button
          onClick={() => {
            setSaved(!saved);
            toast(saved ? "Removed from Saved Trips" : "Saved to Dream Trips");
          }}
          className={`rounded-full border px-5 text-[14px] font-semibold transition ${saved ? "border-brand bg-brand-soft text-brand" : "border-line bg-white"}`}
        >
          {saved ? "Saved" : "Save trip"}
        </button>
        <Link
          href={to("/itinerary")}
          className="flex flex-1 items-center justify-center rounded-full bg-brand py-3.5 text-[14.5px] font-semibold text-white shadow-lg shadow-brand/30 hover:bg-brand-dark"
        >
          Plan this trip
        </Link>
      </div>
    </div>
  );
}
