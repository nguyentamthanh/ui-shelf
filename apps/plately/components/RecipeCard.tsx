"use client";

import Link from "next/link";
import { Heart, Star } from "lucide-react";
import Photo from "./Photo";
import { actions, useStore } from "../lib/store";
import { creatorById, type Recipe } from "../lib/data";
import { to } from "../lib/routes";

export function HeartButton({ id, className = "" }: { id: string; className?: string }) {
  const saved = useStore((s) => s.saved.includes(id));
  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        actions.toggleSaved(id);
      }}
      aria-label={saved ? "Unsave" : "Save"}
      className={`grid size-9 place-items-center rounded-full bg-white/90 shadow-sm backdrop-blur transition active:scale-90 ${className}`}
    >
      <Heart size={17} className={saved ? "fill-brand text-brand" : "text-ink"} />
    </button>
  );
}

export function Pills({ r, className = "" }: { r: Recipe; className?: string }) {
  return (
    <p className={`text-[12px] text-muted ${className}`}>
      {r.time} min · {r.servings} servings · <span className="font-medium text-[#22a861]">{r.difficulty}</span>
    </p>
  );
}

/** Large feed card: big photo, heart, title, creator, rating, metadata. */
export default function RecipeCard({ r, compact }: { r: Recipe; compact?: boolean }) {
  const c = creatorById(r.creator);
  return (
    <Link href={`${to("/recipe")}#${r.id}`} className="block overflow-hidden rounded-3xl bg-white shadow-[0_8px_30px_-12px_rgba(90,40,20,0.18)] transition hover:-translate-y-0.5">
      <Photo id={r.image} w={compact ? 400 : 800} className={compact ? "h-[130px]" : "h-[200px]"}>
        <HeartButton id={r.id} className="absolute right-3 top-3" />
      </Photo>
      <div className={compact ? "p-3" : "p-4"}>
        <p className={`font-serif font-bold leading-tight ${compact ? "text-[14px]" : "text-[18px]"}`}>{r.title}</p>
        <div className="mt-1.5 flex items-center gap-2">
          <Photo id={c.avatar} w={80} className="size-5 shrink-0 rounded-full" />
          <span className="truncate text-[12px] text-muted">{c.name}</span>
          <span className="ml-auto flex items-center gap-0.5 text-[12px] font-semibold">
            <Star size={12} className="fill-amber-400 text-amber-400" /> {r.rating}
          </span>
        </div>
        {!compact && <Pills r={r} className="mt-2" />}
      </div>
    </Link>
  );
}
