"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Briefcase, ChevronLeft, Flag, Heart, MapPin, MessageCircle, Share2, Sparkles } from "lucide-react";
import Photo from "../components/Photo";
import { ActiveDot, Verified } from "../components/bits";
import { useToast } from "../components/Toast";
import { me, personById, type Person } from "../lib/data";
import { actions } from "../lib/store";
import { to } from "../lib/routes";

export default function PersonDetail() {
  const router = useRouter();
  const toast = useToast();
  const [p, setP] = useState<Person>(personById("olivia"));
  const [shot, setShot] = useState(0);
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) setP(personById(id));
  }, []);

  const shared = p.interests.filter((i) => me.interests.includes(i));

  return (
    <div className="relative">
      <div className="relative h-[440px]">
        {p.photos.map((s, i) => (
          <Photo key={s} id={s} w={900} tone="dark" className={`absolute! inset-0 transition-opacity duration-500 ${i === shot ? "opacity-100" : "opacity-0"}`} />
        ))}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60" />
        {/* tap zones */}
        <button className="absolute inset-y-0 left-0 w-1/2" onClick={() => setShot(Math.max(0, shot - 1))} aria-label="Previous photo" />
        <button className="absolute inset-y-0 right-0 w-1/2" onClick={() => setShot(Math.min(p.photos.length - 1, shot + 1))} aria-label="Next photo" />
        <div className="absolute inset-x-4 top-3 flex gap-1 md:top-11">
          {p.photos.map((s, i) => (
            <span key={s} className={`h-1 flex-1 rounded-full ${i === shot ? "bg-white" : "bg-white/40"}`} />
          ))}
        </div>
        <div className="absolute inset-x-4 top-7 flex gap-2 md:top-15">
          <button onClick={() => router.back()} className="grid size-10 place-items-center rounded-full bg-white/25 text-white backdrop-blur-md" aria-label="Back">
            <ChevronLeft size={22} />
          </button>
          <span className="flex-1" />
          <button onClick={() => toast("Profile link copied")} className="grid size-10 place-items-center rounded-full bg-white/25 text-white backdrop-blur-md" aria-label="Share">
            <Share2 size={17} />
          </button>
          <button onClick={() => router.push(to("/safety"))} className="grid size-10 place-items-center rounded-full bg-white/25 text-white backdrop-blur-md" aria-label="Report">
            <Flag size={17} />
          </button>
        </div>
        <div className="pointer-events-none absolute inset-x-5 bottom-10 text-white">
          <p className="flex items-center gap-2 font-serif text-[32px] font-semibold leading-tight">
            {p.name}, {p.age} {p.verified && <Verified size={22} light />}
          </p>
          <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-white/85">
            <span className="flex items-center gap-1">
              <MapPin size={13} /> {p.km} km away
            </span>
            <span className="flex items-center gap-1">
              <Briefcase size={13} /> {p.job}
            </span>
            {p.active && (
              <span className="flex items-center gap-1.5">
                <ActiveDot className="ring-0" /> Active now
              </span>
            )}
          </p>
        </div>
      </div>

      <div className="relative -mt-6 space-y-4 rounded-t-[28px] bg-[#fbf7f4] px-5 pb-6 pt-6">
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-brand-soft px-3 py-1.5 text-[12px] font-semibold text-brand">💞 Looking for {p.goal.toLowerCase()}</span>
        </div>

        <div className="rounded-3xl bg-gradient-to-br from-[#ff5f7e] to-[#8e7cff] p-5 text-white shadow-lg shadow-brand/25">
          <div className="flex items-center justify-between">
            <div>
              <p className="flex items-center gap-1.5 text-[12px] font-semibold text-white/85">
                <Sparkles size={13} /> Compatibility
              </p>
              <p className="mt-1 text-[36px] font-extrabold leading-none">{p.match}%</p>
            </div>
            <p className="max-w-[160px] text-right text-[12.5px] leading-snug text-white/90">
              You share {shared.length} interests and the same relationship goals
            </p>
          </div>
          {shared.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {shared.map((i) => (
                <span key={i} className="rounded-full bg-white/20 px-2.5 py-1 text-[11px] font-medium backdrop-blur">
                  {i}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-3xl bg-white p-5 shadow-sm">
          <p className="text-[12px] font-semibold uppercase tracking-wider text-muted">About me</p>
          <p className="mt-2 text-[14.5px] leading-relaxed">{p.bio}</p>
        </div>

        {p.prompts.map((pr) => (
          <div key={pr.q} className="rounded-3xl bg-white p-5 shadow-sm">
            <p className="text-[12.5px] font-semibold text-muted">{pr.q}</p>
            <p className="mt-1.5 font-serif text-[20px] font-semibold leading-snug">{pr.a}</p>
          </div>
        ))}

        <div className="rounded-3xl bg-white p-5 shadow-sm">
          <p className="text-[12px] font-semibold uppercase tracking-wider text-muted">Interests</p>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {p.interests.map((i) => (
              <span key={i} className={`rounded-full px-3 py-1.5 text-[12.5px] font-medium ${shared.includes(i) ? "bg-brand-soft text-brand" : "bg-[#f6f2f0]"}`}>
                {i}
              </span>
            ))}
          </div>
          <p className="mt-4 text-[12px] font-semibold uppercase tracking-wider text-muted">Lifestyle</p>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {p.lifestyle.map((l) => (
              <span key={l} className="rounded-full bg-[#f1eeff] px-3 py-1.5 text-[12.5px] font-medium text-[#6b58f0]">
                {l}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-1.5">
          {p.photos.map((s, i) => (
            <button key={s} onClick={() => setShot(i)} aria-label={`Photo ${i + 1}`}>
              <Photo id={s} w={300} className="aspect-[3/4] rounded-2xl" />
            </button>
          ))}
        </div>
      </div>

      <div className="sticky bottom-0 flex gap-3 border-t border-line bg-white/90 px-5 pb-7 pt-3 backdrop-blur-xl">
        <button
          onClick={() => {
            if (!liked) {
              actions.like(p.id, p.likesYou);
              toast(p.likesYou ? `It's a match with ${p.name}! 💞` : `You liked ${p.name}`);
            }
            setLiked(true);
          }}
          className={`flex items-center gap-1.5 rounded-full border px-5 text-[14px] font-semibold transition ${liked ? "border-brand bg-brand-soft text-brand" : "border-line bg-white"}`}
        >
          <Heart size={17} className={liked ? "fill-brand" : ""} /> {liked ? "Liked" : "Like"}
        </button>
        <button
          onClick={() => {
            actions.ensureMatch(p.id);
            router.push(`${to("/chat")}#${p.id}`);
          }}
          className="flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#ff5f7e] to-[#8e7cff] py-3.5 text-[14.5px] font-semibold text-white shadow-lg shadow-brand/30"
        >
          <MessageCircle size={17} /> Send message
        </button>
      </div>
    </div>
  );
}
