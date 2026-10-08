"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Bell, Heart, MapPin, MessageCircle, RotateCcw, SlidersHorizontal, Star, X } from "lucide-react";
import Logo from "../components/Logo";
import { Modal } from "../components/Overlay";
import Photo from "../components/Photo";
import { ActiveDot, MatchPill, Verified } from "../components/bits";
import { useToast } from "../components/Toast";
import { me, people, type Person } from "../lib/data";
import { actions, useStore } from "../lib/store";
import { to } from "../lib/routes";

function Card({ p, top, dx, onOpen }: { p: Person; top: boolean; dx: number; onOpen: () => void }) {
  const rot = dx / 18;
  return (
    <div
      className="absolute inset-0 select-none overflow-hidden rounded-[28px] shadow-[0_20px_50px_-20px_rgba(120,40,80,0.45)]"
      style={top ? { transform: `translateX(${dx}px) rotate(${rot}deg)`, transition: dx === 0 ? "transform .3s" : "none" } : { transform: "scale(.95) translateY(14px)" }}
    >
      <Photo id={p.photos[0]} w={800} tone="dark" className="h-full w-full">
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/10" />
        {top && dx > 40 && (
          <span className="absolute left-5 top-6 -rotate-12 rounded-xl border-4 border-[#22c55e] px-3 py-1 text-[26px] font-extrabold text-[#22c55e]" style={{ opacity: Math.min(1, dx / 120) }}>
            LIKE
          </span>
        )}
        {top && dx < -40 && (
          <span className="absolute right-5 top-6 rotate-12 rounded-xl border-4 border-[#ff5f7e] px-3 py-1 text-[26px] font-extrabold text-[#ff5f7e]" style={{ opacity: Math.min(1, -dx / 120) }}>
            NOPE
          </span>
        )}
        <div className="absolute right-4 top-4">
          <MatchPill value={p.match} light />
        </div>
        <button onClick={onOpen} className="absolute inset-x-5 bottom-5 text-left text-white">
          <p className="flex items-center gap-2 font-serif text-[30px] font-semibold leading-tight">
            {p.name}, {p.age} {p.verified && <Verified size={22} light />}
          </p>
          <p className="mt-0.5 flex items-center gap-1.5 text-[13px] text-white/85">
            <MapPin size={13} /> {p.city} · {p.km} km away {p.active && <><ActiveDot className="ml-1 ring-0" /> Active now</>}
          </p>
          <p className="mt-2 line-clamp-2 text-[13.5px] leading-snug text-white/90">{p.bio}</p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {p.interests.slice(0, 3).map((i) => (
              <span key={i} className="rounded-full bg-white/20 px-3 py-1 text-[11.5px] font-medium backdrop-blur-md">
                {i}
              </span>
            ))}
          </div>
        </button>
      </Photo>
    </div>
  );
}

export default function Discover() {
  const router = useRouter();
  const toast = useToast();
  const liked = useStore((s) => s.liked);
  const passed = useStore((s) => s.passed);
  const deck = people.filter((p) => !liked.includes(p.id) && !passed.includes(p.id));
  const [dx, setDx] = useState(0);
  const [matched, setMatched] = useState<Person | null>(null);
  const start = useRef<number | null>(null);

  const top = deck[0];

  const decide = (kind: "like" | "pass" | "super") => {
    if (!top) return;
    setDx(kind === "pass" ? -600 : 600);
    setTimeout(() => {
      if (kind === "pass") actions.pass(top.id);
      else {
        const mutual = top.likesYou;
        actions.like(top.id, mutual);
        if (mutual) setMatched(top);
        else if (kind === "super") toast(`Super-liked ${top.name} ⭐`);
      }
      setDx(0);
    }, 220);
  };

  const release = () => {
    start.current = null;
    if (dx > 110) decide("like");
    else if (dx < -110) decide("pass");
    else setDx(0);
  };

  return (
    <div className="flex min-h-full flex-col px-4 pb-4">
      <div className="flex items-center gap-2 pt-1">
        <div className="scale-[0.55] origin-left">
          <Logo size={30} />
        </div>
        <span className="-ml-6 flex flex-1 items-center gap-1 text-[12px] text-muted">
          <MapPin size={12} /> San Francisco
        </span>
        <Link href={to("/preferences")} className="grid size-10 place-items-center rounded-full border border-line bg-white" aria-label="Filters">
          <SlidersHorizontal size={18} />
        </Link>
        <Link href={to("/notifications")} className="relative grid size-10 place-items-center rounded-full border border-line bg-white" aria-label="Notifications">
          <Bell size={18} />
          <span className="absolute right-2.5 top-2 size-2 rounded-full bg-brand ring-2 ring-white" />
        </Link>
      </div>

      <div
        className="relative mt-3 min-h-[440px] flex-1 touch-none"
        onPointerDown={(e) => {
          start.current = e.clientX;
        }}
        onPointerMove={(e) => start.current !== null && setDx(e.clientX - start.current)}
        onPointerUp={release}
        onPointerLeave={() => start.current !== null && release()}
      >
        {top ? (
          [...deck.slice(0, 2)].reverse().map((p) => (
            <Card key={p.id} p={p} top={p.id === top.id} dx={p.id === top.id ? dx : 0} onOpen={() => Math.abs(dx) < 5 && router.push(`${to("/person")}#${p.id}`)} />
          ))
        ) : (
          <div className="flex h-full flex-col items-center justify-center rounded-[28px] bg-gradient-to-br from-[#fff0f3] to-[#f1eeff] px-8 text-center">
            <span className="text-[48px]">💫</span>
            <p className="mt-3 font-serif text-[22px] font-semibold">You&apos;re all caught up</p>
            <p className="mt-1 text-[13px] text-muted">New people join every day. Widen your preferences to see more.</p>
            <button onClick={() => actions.resetDeck()} className="mt-5 flex items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-[13px] font-semibold shadow-sm">
              <RotateCcw size={14} /> Start over
            </button>
          </div>
        )}
      </div>

      {top && (
        <div className="mt-4 flex items-center justify-center gap-4">
          <button onClick={() => decide("pass")} className="grid size-14 place-items-center rounded-full bg-white text-[#ff5f7e] shadow-lg shadow-black/5 transition active:scale-90" aria-label="Pass">
            <X size={26} strokeWidth={2.6} />
          </button>
          <button onClick={() => decide("super")} className="grid size-12 place-items-center rounded-full bg-white text-[#8e7cff] shadow-lg shadow-black/5 transition active:scale-90" aria-label="Super like">
            <Star size={22} fill="currentColor" />
          </button>
          <button
            onClick={() => decide("like")}
            className="grid size-16 place-items-center rounded-full bg-gradient-to-br from-[#ff5f7e] to-[#8e7cff] text-white shadow-xl shadow-brand/40 transition active:scale-90"
            aria-label="Like"
          >
            <Heart size={28} fill="currentColor" />
          </button>
          <button
            onClick={() => {
              actions.ensureMatch(top.id);
              router.push(`${to("/chat")}#${top.id}`);
            }}
            className="grid size-12 place-items-center rounded-full bg-white text-ink shadow-lg shadow-black/5 transition active:scale-90"
            aria-label="Message"
          >
            <MessageCircle size={21} />
          </button>
        </div>
      )}

      <Modal open={!!matched} onClose={() => setMatched(null)}>
        {matched && (
          <>
            <p className="bg-gradient-to-r from-[#ff5f7e] to-[#8e7cff] bg-clip-text font-serif text-[32px] font-semibold text-transparent">It&apos;s a match!</p>
            <p className="mt-1 text-[13px] text-muted">You and {matched.name} liked each other</p>
            <div className="mt-5 flex justify-center">
              <Photo id={me.avatar} w={200} className="size-24 -rotate-6 rounded-3xl border-4 border-white shadow-lg" />
              <Photo id={matched.photos[0]} w={200} className="-ml-4 size-24 rotate-6 rounded-3xl border-4 border-white shadow-lg" />
            </div>
            <button
              onClick={() => router.push(`${to("/chat")}#${matched.id}`)}
              className="mt-6 w-full rounded-full bg-gradient-to-r from-[#ff5f7e] to-[#8e7cff] py-3.5 text-[14.5px] font-semibold text-white shadow-lg shadow-brand/30"
            >
              Send a message
            </button>
            <button onClick={() => setMatched(null)} className="mt-2 w-full py-2 text-[13px] font-medium text-muted hover:text-ink">
              Keep swiping
            </button>
          </>
        )}
      </Modal>
    </div>
  );
}
