"use client";

import Link from "next/link";
import { CalendarPlus, Navigation } from "lucide-react";
import { CalendarArt, CheckBadge, Sparkle } from "../components/Art3D";
import Photo from "../components/Photo";
import { Card, GlassButton, PrimaryButton } from "../components/ui";
import { useToast } from "../components/Toast";
import { clinics, dentistById, treatmentById } from "../lib/data";
import { useStore } from "../lib/store";
import { to } from "../lib/routes";

export default function Confirmed() {
  const toast = useToast();
  const appt = useStore((s) => s.appointments.find((a) => a.id === s.lastBooked) ?? s.appointments[0]);
  const d = dentistById(appt.dentistId);
  const clinic = clinics.find((c) => c.name === d.clinic) ?? clinics[0];

  return (
    <div className="flex min-h-full flex-col px-6 pb-8 pt-4">
      <div className="relative mx-auto mt-4 flex h-[190px] w-[220px] items-center justify-center">
        <svg viewBox="0 0 220 190" className="absolute inset-0 h-full w-full" aria-hidden>
          <Sparkle x={30} y={40} s={1.4} />
          <Sparkle x={190} y={30} s={1} delay={0.7} />
          <Sparkle x={200} y={150} s={1.2} delay={1.2} color="#fff" />
        </svg>
        <CalendarArt size={170} />
        <div className="absolute -bottom-2 -right-1">
          <CheckBadge size={58} />
        </div>
      </div>

      <h1 className="mt-4 text-center text-[27px] font-extrabold tracking-tight text-[#075a92]">Appointment Confirmed</h1>
      <p className="mt-1 text-center text-[13.5px] text-muted">We&apos;ve sent the details to your email.</p>

      <Card className="mt-6 p-4">
        <div className="flex items-center gap-3">
          <Photo id={d.photo} w={200} className="size-14 rounded-2xl" />
          <div>
            <p className="text-[15px] font-bold">{d.name}</p>
            <p className="text-[12px] text-muted">{treatmentById(appt.treatment).name}</p>
          </div>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2.5 text-[12.5px]">
          <div className="rounded-2xl bg-[#eaf6ff] p-3">
            <p className="text-muted">Date</p>
            <p className="mt-0.5 font-bold">{appt.date}</p>
          </div>
          <div className="rounded-2xl bg-[#eaf6ff] p-3">
            <p className="text-muted">Time</p>
            <p className="mt-0.5 font-bold">{appt.time}</p>
          </div>
        </div>
        <p className="mt-3 text-[12.5px] text-muted">
          {appt.mode === "Video" ? "Video consultation — link in Messages" : `${clinic.name}, ${clinic.address}`}
        </p>
      </Card>

      <div className="mt-6 grid grid-cols-2 gap-3">
        <GlassButton onClick={() => toast("Added to your calendar")} className="py-3.5 text-[13.5px]">
          <CalendarPlus size={16} /> Add to Calendar
        </GlassButton>
        <GlassButton onClick={() => toast("Opening directions…")} className="py-3.5 text-[13.5px]">
          <Navigation size={16} /> Directions
        </GlassButton>
      </div>

      <div className="mt-auto space-y-2 pt-6">
        <Link href={to("/appointments")} className="block">
          <PrimaryButton>View My Appointments</PrimaryButton>
        </Link>
        <Link href={to("/home")} className="block py-2 text-center text-[13px] font-medium text-muted hover:text-ink">
          Back to Home
        </Link>
      </div>
    </div>
  );
}
