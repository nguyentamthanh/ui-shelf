"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Bell, CalendarDays, Heart, Search, SlidersHorizontal, Stethoscope, Siren, Sparkles, Video } from "lucide-react";
import { Shield, Tooth, TreatIcon } from "../components/Art3D";
import DentistCard from "../components/DentistCard";
import Photo from "../components/Photo";
import { Card, SectionTitle } from "../components/ui";
import { dentistById, dentists, treatmentById, treatments, user } from "../lib/data";
import { useStore } from "../lib/store";
import { to } from "../lib/routes";

const actions = [
  { label: "Find Dentist", icon: Stethoscope, href: "/dentists" },
  { label: "Appointments", icon: CalendarDays, href: "/appointments" },
  { label: "Treatments", icon: Sparkles, href: "/treatments" },
  { label: "Emergency", icon: Siren, href: "/emergency", danger: true },
];

export default function Home() {
  const router = useRouter();
  const upcoming = useStore((s) => s.appointments.filter((a) => a.status === "Upcoming")[0]);
  const d = upcoming ? dentistById(upcoming.dentistId) : null;

  return (
    <div className="px-5 pb-4">
      <div className="flex items-center gap-3 pt-2">
        <Photo id={user.photo} w={150} className="size-11 rounded-full border-2 border-white shadow" />
        <div className="flex-1">
          <p className="text-[12px] text-muted">Good morning 👋</p>
          <p className="text-[18px] font-extrabold tracking-tight text-[#075a92]">{user.name.split(" ")[0]}, keep smiling</p>
        </div>
        <Link href={to("/saved")} className="grid size-10 place-items-center rounded-full border border-white bg-white/75 shadow-sm backdrop-blur" aria-label="Saved">
          <Heart size={18} />
        </Link>
        <Link href={to("/notifications")} className="relative grid size-10 place-items-center rounded-full border border-white bg-white/75 shadow-sm backdrop-blur" aria-label="Notifications">
          <Bell size={18} />
          <span className="absolute right-2.5 top-2 size-2 rounded-full bg-[#24d4df] ring-2 ring-white" />
        </Link>
      </div>

      <div className="mt-4 flex gap-2">
        <button onClick={() => router.push(to("/dentists"))} className="flex flex-1 items-center gap-2.5 rounded-full border border-white bg-white/75 px-4 py-3 text-left text-[13.5px] text-[#9fb3c3] shadow-sm backdrop-blur">
          <Search size={17} className="text-muted" /> Search dentists, treatments
        </button>
        <button onClick={() => router.push(to("/dentists"))} className="grid size-12 place-items-center rounded-full bg-gradient-to-br from-[#24d4df] to-[#3ba5ff] text-white shadow-lg shadow-[#24d4df]/35" aria-label="Filters">
          <SlidersHorizontal size={18} />
        </button>
      </div>

      {/* hero */}
      <div className="relative mt-4 overflow-hidden rounded-[30px] bg-gradient-to-br from-[#bfe9ff] via-[#d9f3ff] to-[#f0fbff] p-5 shadow-[0_20px_40px_-20px_rgba(7,90,146,0.45)]">
        <div className="absolute -right-6 -top-8 size-40 rounded-full bg-white/50 blur-xl" />
        <div className="relative max-w-[58%]">
          <h2 className="text-[22px] font-extrabold leading-tight tracking-tight text-[#075a92]">Healthy Teeth,<br />Happy Life</h2>
          <p className="mt-1 text-[12px] text-[#4d7690]">Book a checkup in under a minute.</p>
          <Link href={to("/dentists")} className="mt-3 inline-flex rounded-full bg-[#075a92] px-4 py-2 text-[12.5px] font-semibold text-white shadow-md">
            Book Now
          </Link>
        </div>
        <div className="dc-float absolute -bottom-2 right-3">
          <Tooth size={112} />
        </div>
        <Shield size={52} className="absolute bottom-2 right-24" />
      </div>

      {/* quick actions */}
      <div className="mt-5 grid grid-cols-4 gap-2.5">
        {actions.map(({ label, icon: Icon, href, danger }) => (
          <Link key={label} href={to(href)} className="flex flex-col items-center gap-2">
            <span className={`grid size-[60px] place-items-center rounded-[22px] border border-white shadow-[0_8px_20px_-8px_rgba(7,90,146,0.3)] backdrop-blur ${danger ? "bg-[#ffe6e8] text-[#e5485e]" : "bg-white/80 text-[#1aa7d9]"}`}>
              <Icon size={24} />
            </span>
            <span className="text-center text-[11.5px] font-medium leading-tight">{label}</span>
          </Link>
        ))}
      </div>

      {/* upcoming */}
      {upcoming && d && (
        <div className="mt-6">
          <SectionTitle title="Upcoming Appointment" action="See all" onAction={() => router.push(to("/appointments"))} />
          <Card className="mt-3 flex items-center gap-3 p-3">
            <Photo id={d.photo} w={200} className="size-14 shrink-0 rounded-2xl" />
            <div className="min-w-0 flex-1">
              <p className="text-[14.5px] font-bold">{d.name}</p>
              <p className="text-[12px] text-muted">{treatmentById(upcoming.treatment).name}</p>
              <p className="mt-0.5 text-[12px] font-semibold text-[#0b7bc0]">
                {upcoming.date} · {upcoming.time}
              </p>
            </div>
            <Link href={to("/video")} className="grid size-11 place-items-center rounded-2xl bg-gradient-to-br from-[#24d4df] to-[#3ba5ff] text-white shadow-md shadow-[#24d4df]/30" aria-label="Join video consult">
              <Video size={19} />
            </Link>
          </Card>
        </div>
      )}

      {/* treatments */}
      <div className="mt-6">
        <SectionTitle title="Popular Treatments" action="See all" onAction={() => router.push(to("/treatments"))} />
        <div className="no-scrollbar -mx-5 mt-3 flex gap-3 overflow-x-auto px-5 pb-2">
          {treatments.slice(0, 6).map((t) => (
            <Link key={t.id} href={`${to("/treatment")}#${t.id}`} className="flex w-[110px] shrink-0 flex-col items-center rounded-3xl border border-white bg-white/75 px-2 py-3 shadow-[0_8px_30px_-12px_rgba(7,90,146,0.25)] backdrop-blur">
              <TreatIcon kind={t.id} size={56} />
              <p className="mt-1.5 text-center text-[12px] font-semibold leading-tight">{t.name}</p>
              <p className="text-[11px] font-bold text-[#1aa7d9]">from ${t.price}</p>
            </Link>
          ))}
        </div>
      </div>

      {/* dentists */}
      <div className="mt-4">
        <SectionTitle title="Recommended Dentists" action="See all" onAction={() => router.push(to("/dentists"))} />
        <div className="no-scrollbar -mx-5 mt-3 flex gap-3 overflow-x-auto px-5 pb-2">
          {dentists.map((x) => (
            <DentistCard key={x.id} d={x} compact />
          ))}
        </div>
      </div>
    </div>
  );
}
