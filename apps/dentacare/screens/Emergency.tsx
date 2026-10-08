"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Clock, MapPin, Phone } from "lucide-react";
import Header from "../components/Header";
import { TreatIcon } from "../components/Art3D";
import Photo from "../components/Photo";
import { Card, PrimaryButton } from "../components/ui";
import { useToast } from "../components/Toast";
import { clinics } from "../lib/data";
import { actions } from "../lib/store";
import { to } from "../lib/routes";

const issues = [
  { id: "pain", label: "Severe tooth pain", emoji: "😖" },
  { id: "chip", label: "Chipped or broken tooth", emoji: "🦷" },
  { id: "filling", label: "Lost filling or crown", emoji: "🧩" },
  { id: "swelling", label: "Swelling in the face", emoji: "🤕" },
];

export default function Emergency() {
  const router = useRouter();
  const toast = useToast();
  const [issue, setIssue] = useState("pain");
  const nearby = [...clinics].sort((a, b) => Number(b.open24) - Number(a.open24) || a.km - b.km);

  return (
    <div className="pb-6">
      <Header title="Emergency Care" />
      <div className="space-y-5 px-5">
        <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#ff8a96] to-[#ff5d73] p-5 text-white shadow-[0_20px_40px_-20px_rgba(255,93,115,0.7)]">
          <div className="absolute -right-8 -top-8 size-36 rounded-full bg-white/20 blur-xl" />
          <div className="relative flex items-center gap-4">
            <div className="dc-float">
              <TreatIcon kind="emergency" size={72} />
            </div>
            <div>
              <p className="text-[20px] font-extrabold leading-tight">Emergency Assistance</p>
              <p className="mt-1 text-[12.5px] text-white/90">Stay calm — help is minutes away. Our team is here 24/7.</p>
            </div>
          </div>
          <button onClick={() => toast("Calling emergency line…")} className="relative mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-white py-3.5 text-[14.5px] font-bold text-[#e5485e] shadow-lg">
            <Phone size={17} /> Call Now
          </button>
        </div>

        <div>
          <p className="text-[14px] font-bold">What&apos;s happening?</p>
          <div className="mt-2.5 grid grid-cols-2 gap-2.5">
            {issues.map((i) => (
              <button key={i.id} onClick={() => setIssue(i.id)} className={`rounded-2xl border p-3.5 text-left transition ${issue === i.id ? "border-[#ff6b7e] bg-white shadow-lg shadow-[#ff6b7e]/20" : "border-white bg-white/70 backdrop-blur"}`}>
                <span className="text-[22px]">{i.emoji}</span>
                <span className="mt-1 block text-[12.5px] font-semibold leading-tight">{i.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-[14px] font-bold">Nearby clinics</p>
          <div className="mt-2.5 space-y-2.5">
            {nearby.map((c) => (
              <Card key={c.id} className="flex items-center gap-3 p-3">
                <Photo id={c.photo} w={200} className="size-16 shrink-0 rounded-2xl" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[14px] font-bold">{c.name}</p>
                  <p className="flex items-center gap-1 text-[12px] text-muted">
                    <MapPin size={12} /> {c.km} km
                  </p>
                  <span className={`mt-1 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10.5px] font-bold ${c.open24 ? "bg-[#dcf8ee] text-[#16915f]" : "bg-[#eaf6ff] text-[#0b7bc0]"}`}>
                    <Clock size={10} /> {c.open24 ? "Open 24h" : "Closes 8 PM"}
                  </span>
                </div>
                <button onClick={() => toast(`Calling ${c.name}…`)} className="grid size-10 place-items-center rounded-full bg-[#eaf6ff] text-[#1aa7d9]" aria-label={`Call ${c.name}`}>
                  <Phone size={17} />
                </button>
              </Card>
            ))}
          </div>
        </div>

        <PrimaryButton
          onClick={() => {
            actions.setDraft({ treatment: "emergency", dentistId: "michael", date: "Mon, Oct 12", time: "9:00 AM" });
            router.push(to("/book"));
          }}
        >
          Book Urgent Appointment
        </PrimaryButton>
      </div>
    </div>
  );
}
