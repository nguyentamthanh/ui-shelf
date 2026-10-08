"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Award, BadgeCheck, CalendarCheck, ChevronLeft, MapPin, MessageCircle, Share2, Star, Video } from "lucide-react";
import { SaveHeart } from "../components/DentistCard";
import Photo from "../components/Photo";
import { Card, PrimaryButton, SectionTitle } from "../components/ui";
import { useToast } from "../components/Toast";
import { clinics, dentistById, reviews, treatmentById, type Dentist } from "../lib/data";
import { actions } from "../lib/store";
import { to } from "../lib/routes";

export default function DentistProfile() {
  const router = useRouter();
  const toast = useToast();
  const [d, setD] = useState<Dentist>(dentistById("michael"));

  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) setD(dentistById(id));
  }, []);

  const clinic = clinics.find((c) => c.name === d.clinic) ?? clinics[0];

  const book = () => {
    actions.setDraft({ dentistId: d.id, treatment: (d.treatments[0] ?? "checkup") as never });
    router.push(`${to("/book")}#${d.id}`);
  };

  return (
    <div className="relative">
      <div className="relative h-[330px]">
        <Photo id={d.photo} w={900} className="absolute! inset-0" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#075a92]/30 via-transparent to-[#f7fbff]" />
        <div className="absolute inset-x-4 top-4 flex items-center gap-2 md:top-12">
          <button onClick={() => router.back()} className="grid size-10 place-items-center rounded-full border border-white bg-white/80 backdrop-blur" aria-label="Back">
            <ChevronLeft size={22} />
          </button>
          <span className="flex-1" />
          <button onClick={() => toast("Profile link copied")} className="grid size-10 place-items-center rounded-full border border-white bg-white/80 backdrop-blur" aria-label="Share">
            <Share2 size={17} />
          </button>
          <SaveHeart id={d.id} className="size-10" />
        </div>
      </div>

      <div className="relative -mt-12 px-5 pb-28">
        <Card className="p-5">
          <p className="flex items-center gap-1.5 text-[22px] font-extrabold tracking-tight">
            {d.name} {d.verified && <BadgeCheck size={20} className="fill-[#24a7f0] text-white" />}
          </p>
          <p className="text-[13px] text-muted">{d.specialty} · {d.clinic}</p>
          <div className="mt-3 grid grid-cols-3 gap-2 text-center">
            {[
              { v: d.rating.toFixed(1), l: `${d.reviews} reviews`, icon: Star },
              { v: `${d.years} yrs`, l: "Experience", icon: Award },
              { v: `$${d.price}`, l: "Per visit", icon: CalendarCheck },
            ].map(({ v, l, icon: Icon }) => (
              <div key={l} className="rounded-2xl bg-[#eaf6ff] py-2.5">
                <Icon size={15} className="mx-auto text-[#1aa7d9]" />
                <p className="mt-1 text-[15px] font-extrabold">{v}</p>
                <p className="text-[10.5px] text-muted">{l}</p>
              </div>
            ))}
          </div>
        </Card>

        <h2 className="mt-5 text-[16px] font-bold">About</h2>
        <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted">{d.about}</p>

        <h2 className="mt-5 text-[16px] font-bold">Certifications</h2>
        <ul className="mt-2 space-y-2">
          {d.certs.map((c) => (
            <li key={c} className="flex items-center gap-2.5 text-[13px]">
              <span className="grid size-6 place-items-center rounded-full bg-[#dcf8ee] text-[#16915f]">
                <Award size={13} />
              </span>
              {c}
            </li>
          ))}
        </ul>

        <h2 className="mt-5 text-[16px] font-bold">Treatments</h2>
        <div className="mt-2 flex flex-wrap gap-2">
          {d.treatments.map((t) => (
            <Link key={t} href={`${to("/treatment")}#${t}`} className="rounded-full border border-white bg-white/80 px-3.5 py-1.5 text-[12.5px] font-semibold text-[#075a92] shadow-sm">
              {treatmentById(t).name}
            </Link>
          ))}
        </div>

        <div className="mt-5">
          <SectionTitle title="Clinic" action="Details" onAction={() => router.push(`${to("/clinic")}#${clinic.id}`)} />
          <div className="no-scrollbar -mx-5 mt-3 flex gap-2.5 overflow-x-auto px-5">
            {clinic.gallery.map((g) => (
              <Photo key={g} id={g} w={400} className="h-24 w-36 shrink-0 rounded-2xl" />
            ))}
          </div>
          <p className="mt-2.5 flex items-center gap-1.5 text-[12.5px] text-muted">
            <MapPin size={14} className="text-[#1aa7d9]" /> {clinic.address}
          </p>
        </div>

        <h2 className="mt-5 text-[16px] font-bold">Reviews</h2>
        <div className="mt-2 space-y-2.5">
          {reviews.map((r) => (
            <Card key={r.id} className="p-3.5">
              <div className="flex items-center justify-between">
                <p className="text-[13.5px] font-semibold">{r.name}</p>
                <span className="flex gap-0.5">
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star key={i} size={12} className={i < r.rating ? "fill-amber-400 text-amber-400" : "text-[#cfe3f0]"} />
                  ))}
                </span>
              </div>
              <p className="mt-1 text-[12.5px] leading-snug text-muted">{r.text}</p>
            </Card>
          ))}
        </div>
      </div>

      <div className="sticky bottom-0 flex gap-2.5 border-t border-white bg-white/80 px-4 pb-6 pt-3 backdrop-blur-xl">
        <button
          onClick={() => {
            actions.ensureThread(d.id);
            router.push(`${to("/messages")}#${d.id}`);
          }}
          className="grid size-12 place-items-center rounded-full border border-white bg-white shadow-sm"
          aria-label="Message"
        >
          <MessageCircle size={19} className="text-[#075a92]" />
        </button>
        <Link href={to("/video")} className="grid size-12 place-items-center rounded-full border border-white bg-white shadow-sm" aria-label="Video consult">
          <Video size={19} className="text-[#075a92]" />
        </Link>
        <PrimaryButton onClick={book} className="flex-1 py-3.5">
          Book Appointment
        </PrimaryButton>
      </div>
    </div>
  );
}
