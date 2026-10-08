"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, ChevronLeft, Clock, MapPin, Star } from "lucide-react";
import Photo from "../components/Photo";
import { Card, PrimaryButton, SectionTitle } from "../components/ui";
import { clinics, dentists, reviews } from "../lib/data";
import { to } from "../lib/routes";

export default function Clinic() {
  const router = useRouter();
  const [c, setC] = useState(clinics[0]);

  useEffect(() => {
    const id = window.location.hash.slice(1);
    const found = clinics.find((x) => x.id === id);
    if (found) setC(found);
  }, []);

  const staff = dentists.filter((d) => d.clinic === c.name);

  return (
    <div className="relative">
      <div className="relative h-[270px]">
        <Photo id={c.photo} w={900} className="absolute! inset-0" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#075a92]/30 via-transparent to-[#f7fbff]" />
        <button onClick={() => router.back()} className="absolute left-4 top-4 grid size-10 place-items-center rounded-full border border-white bg-white/80 backdrop-blur md:top-12" aria-label="Back">
          <ChevronLeft size={22} />
        </button>
      </div>

      <div className="relative -mt-10 px-5 pb-28">
        <Card className="p-5">
          <h1 className="text-[22px] font-extrabold tracking-tight text-[#075a92]">{c.name}</h1>
          <p className="mt-1 flex items-center gap-1.5 text-[12.5px] text-muted">
            <MapPin size={13} className="text-[#1aa7d9]" /> {c.address}
          </p>
          <div className="mt-3 flex flex-wrap gap-2 text-[12px] font-semibold">
            <span className="flex items-center gap-1 rounded-full bg-[#fff6dd] px-3 py-1.5">
              <Star size={12} className="fill-amber-400 text-amber-400" /> {c.rating} ({c.reviews})
            </span>
            <span className={`flex items-center gap-1 rounded-full px-3 py-1.5 ${c.open24 ? "bg-[#dcf8ee] text-[#16915f]" : "bg-[#eaf6ff] text-[#0b7bc0]"}`}>
              <Clock size={12} /> {c.hours}
            </span>
          </div>
        </Card>

        <div className="mt-5 overflow-hidden rounded-[26px] border border-white">
          <div className="relative h-[130px] bg-[#e6f4fb]">
            <svg viewBox="0 0 320 130" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden>
              <path d="M0 40 H320 M0 95 H320 M80 0 V130 M220 0 V130" stroke="#fff" strokeWidth="8" />
              <path d="M0 10 L320 120" stroke="#fff" strokeWidth="5" />
            </svg>
            <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-full">
              <span className="block rounded-full bg-white px-2.5 py-1 text-[11px] font-bold text-[#075a92] shadow-lg">{c.km} km</span>
              <span className="mx-auto mt-0.5 block size-3 rounded-full bg-[#24d4df] ring-4 ring-[#24d4df]/30" />
            </span>
          </div>
        </div>

        <h2 className="mt-5 text-[16px] font-bold">Dentists</h2>
        <div className="mt-2.5 space-y-2.5">
          {staff.map((d) => (
            <Link key={d.id} href={`${to("/dentist")}#${d.id}`} className="flex items-center gap-3 rounded-2xl border border-white bg-white/70 p-2.5 backdrop-blur">
              <Photo id={d.photo} w={150} className="size-12 rounded-xl" />
              <div className="flex-1">
                <p className="text-[13.5px] font-bold">{d.name}</p>
                <p className="text-[11.5px] text-muted">{d.specialty}</p>
              </div>
              <span className="flex items-center gap-1 text-[12px] font-semibold">
                <Star size={12} className="fill-amber-400 text-amber-400" /> {d.rating}
              </span>
            </Link>
          ))}
          {staff.length === 0 && <p className="text-[12.5px] text-muted">Walk-in team available.</p>}
        </div>

        <h2 className="mt-5 text-[16px] font-bold">Facilities</h2>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {c.facilities.map((f) => (
            <span key={f} className="flex items-center gap-1.5 rounded-full border border-white bg-white/80 px-3.5 py-1.5 text-[12.5px] font-medium backdrop-blur">
              <Check size={13} className="text-[#24d4df]" strokeWidth={3} /> {f}
            </span>
          ))}
        </div>

        <div className="mt-5">
          <SectionTitle title="Gallery" />
          <div className="no-scrollbar -mx-5 mt-2.5 flex gap-2.5 overflow-x-auto px-5">
            {c.gallery.map((g) => (
              <Photo key={g} id={g} w={400} className="h-28 w-40 shrink-0 rounded-2xl" />
            ))}
          </div>
        </div>

        <h2 className="mt-5 text-[16px] font-bold">Reviews</h2>
        <div className="mt-2.5 space-y-2.5">
          {reviews.slice(0, 2).map((r) => (
            <Card key={r.id} className="p-3.5">
              <p className="text-[13px] font-semibold">{r.name}</p>
              <p className="mt-1 text-[12.5px] leading-snug text-muted">{r.text}</p>
            </Card>
          ))}
        </div>
      </div>

      <div className="sticky bottom-0 border-t border-white bg-white/80 px-5 pb-6 pt-3 backdrop-blur-xl">
        <PrimaryButton onClick={() => router.push(to("/dentists"))}>Book at this clinic</PrimaryButton>
      </div>
    </div>
  );
}
