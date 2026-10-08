"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Bell, Calendar, MapPin, Search, SlidersHorizontal, Sparkles, Wallet } from "lucide-react";
import Photo from "../components/Photo";
import { Chip, Meta, Rating, SaveButton, SectionTitle } from "../components/ui";
import { useToast } from "../components/Toast";
import { categories, destinations, user } from "../lib/data";
import { to } from "../lib/routes";

const featured = destinations.slice(0, 4);

const categoryTags: Record<string, string[]> = {
  Beach: ["Beach", "Luxury", "Nature"],
  City: ["City", "Culture", "Food"],
  Mountains: ["Adventure", "Road trip"],
  "Road Trips": ["Road trip", "Adventure"],
  Luxury: ["Luxury", "Beach"],
  Food: ["Food", "Culture", "City"],
};

export default function Home() {
  const router = useRouter();
  const toast = useToast();
  const [slide, setSlide] = useState(0);
  const [cat, setCat] = useState<string | null>(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const t = setInterval(() => setSlide((s) => (s + 1) % featured.length), 4500);
    return () => clearInterval(t);
  }, []);

  const hero = featured[slide];
  const q = query.trim().toLowerCase();
  const trending = destinations.filter(
    (d) =>
      (!cat || categoryTags[cat].includes(d.tag)) &&
      (!q || `${d.name} ${d.country}`.toLowerCase().includes(q)),
  );

  return (
    <div className="pb-6">
      {/* top bar */}
      <div className="flex items-center gap-3 px-5 pt-2">
        <div className="flex-1">
          <p className="text-[12px] text-muted">Good morning, {user.name.split(" ")[0]} 👋</p>
          <p className="text-[20px] font-bold tracking-tight">Where to next?</p>
        </div>
        <button onClick={() => toast("You're all caught up")} className="relative grid size-11 place-items-center rounded-full border border-line bg-white" aria-label="Notifications">
          <Bell size={19} />
          <span className="absolute right-3 top-2.5 size-2 rounded-full bg-[#ff6b3d] ring-2 ring-white" />
        </button>
      </div>

      {/* search */}
      <div className="mt-4 px-5">
        <label className="flex items-center gap-3 rounded-full border border-line bg-white px-4 py-3.5 shadow-sm focus-within:border-brand">
          <Search size={18} className="text-muted" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Where do you want to go?"
            className="flex-1 bg-transparent text-[14px] outline-none placeholder:text-muted"
          />
          <button onClick={() => router.push(to("/places"))} aria-label="Filters" className="text-ink">
            <SlidersHorizontal size={18} />
          </button>
        </label>
        <Link
          href={to("/planner")}
          className="mt-3 flex items-center gap-3 rounded-full border border-brand/30 bg-gradient-to-r from-brand-soft via-white to-orange-50 px-4 py-3 text-[13.5px] text-muted transition hover:border-brand"
        >
          <span className="grid size-7 place-items-center rounded-full bg-gradient-to-br from-brand to-[#14b8a6] text-white">
            <Sparkles size={14} />
          </span>
          Ask AI to plan your perfect trip…
        </Link>
      </div>

      {/* categories */}
      <div className="no-scrollbar mt-4 flex gap-2 overflow-x-auto px-5">
        {categories.map((c) => (
          <Chip key={c} active={cat === c} onClick={() => setCat(cat === c ? null : c)}>
            {c}
          </Chip>
        ))}
      </div>

      {/* featured hero */}
      <div className="mt-5 px-5">
        <Link href={`${to("/trip")}#${hero.id}`} className="block">
          <Photo key={hero.id} id={hero.image} w={900} className="animate-page h-[250px] rounded-3xl shadow-xl shadow-black/10">
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            <div className="absolute left-4 top-4">
              <Meta dark>✦ Featured</Meta>
            </div>
            <SaveButton className="absolute right-4 top-4" />
            <div className="absolute inset-x-4 bottom-4 text-white">
              <p className="text-[24px] font-bold leading-tight">
                {hero.name}, {hero.country}
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <Rating value={hero.rating} light reviews={hero.reviews} />
                <Meta dark>{hero.days} Days</Meta>
                <Meta dark>{hero.tag}</Meta>
              </div>
            </div>
          </Photo>
        </Link>
        <div className="mt-3 flex justify-center gap-1.5">
          {featured.map((f, i) => (
            <button
              key={f.id}
              onClick={() => setSlide(i)}
              aria-label={f.name}
              className={`h-1.5 rounded-full transition-all ${i === slide ? "w-5 bg-brand" : "w-1.5 bg-gray-300"}`}
            />
          ))}
        </div>
      </div>

      {/* recommended */}
      <div className="mt-6 px-5">
        <SectionTitle title="Recommended for you" action="See all" onAction={() => router.push(to("/places"))} />
      </div>
      <div className="no-scrollbar mt-3 flex gap-3 overflow-x-auto px-5 pb-2">
        {destinations.slice(2, 7).map((d) => (
          <Link key={d.id} href={`${to("/trip")}#${d.id}`} className="w-[158px] shrink-0">
            <Photo id={d.image} w={400} className="h-[190px] rounded-2xl">
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 to-transparent" />
              <SaveButton className="absolute right-2 top-2 size-8" />
              <div className="absolute inset-x-3 bottom-3 text-white">
                <p className="text-[14px] font-bold leading-tight">{d.name}</p>
                <p className="text-[11px] text-white/80">{d.country}</p>
                <p className="mt-1 text-[11px] font-semibold">
                  {d.budget} · {d.days} Days
                </p>
              </div>
            </Photo>
          </Link>
        ))}
      </div>

      {/* trending */}
      <div className="mt-5 px-5">
        <SectionTitle title={cat ? `${cat} destinations` : "Trending destinations"} />
        <div className="mt-3 space-y-4">
          {trending.map((d) => (
            <Link key={d.id} href={`${to("/trip")}#${d.id}`} className="block overflow-hidden rounded-3xl border border-line bg-white shadow-sm transition hover:shadow-lg">
              <Photo id={d.image} w={800} className="h-[170px]">
                <SaveButton className="absolute right-3 top-3" />
              </Photo>
              <div className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-[16px] font-bold">{d.name}</p>
                    <p className="flex items-center gap-1 text-[12px] text-muted">
                      <MapPin size={12} /> {d.country}
                    </p>
                  </div>
                  <Rating value={d.rating} reviews={d.reviews} />
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Meta>
                    <Wallet size={11} /> {d.budget}
                  </Meta>
                  <Meta>
                    <Calendar size={11} /> {d.days} Days
                  </Meta>
                  <Meta>{d.tag}</Meta>
                </div>
              </div>
            </Link>
          ))}
          {trending.length === 0 && <p className="py-8 text-center text-[13px] text-muted">No destinations match “{query}”.</p>}
        </div>
      </div>
    </div>
  );
}
