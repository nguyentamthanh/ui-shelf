"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Building, Video } from "lucide-react";
import Header from "../components/Header";
import Photo from "../components/Photo";
import { Card, Chip, PrimaryButton } from "../components/ui";
import { dentistById, slots, treatmentById, treatments } from "../lib/data";
import { actions, useStore } from "../lib/store";
import { to } from "../lib/routes";

const days = [
  { d: "Mon", n: 12, full: "Mon, Oct 12" },
  { d: "Tue", n: 13, full: "Tue, Oct 13" },
  { d: "Wed", n: 14, full: "Wed, Oct 14" },
  { d: "Thu", n: 15, full: "Thu, Oct 15" },
  { d: "Fri", n: 16, full: "Fri, Oct 16" },
  { d: "Sat", n: 17, full: "Sat, Oct 17" },
  { d: "Sun", n: 18, full: "Sun, Oct 18" },
];
const unavailable = ["9:30 AM", "1:00 PM"];

export default function Book() {
  const router = useRouter();
  const draft = useStore((s) => s.draft);
  const d = dentistById(draft.dentistId);
  const t = treatmentById(draft.treatment);
  const fee = draft.mode === "Video" ? Math.round(d.price * 0.8) : d.price;

  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) actions.setDraft({ dentistId: id });
  }, []);

  return (
    <div className="pb-6">
      <Header title="Book Appointment" />
      <div className="space-y-5 px-5">
        <Card className="flex items-center gap-3 p-3">
          <Photo id={d.photo} w={200} className="size-14 rounded-2xl" />
          <div className="flex-1">
            <p className="text-[15px] font-bold">{d.name}</p>
            <p className="text-[12px] text-muted">{d.specialty}</p>
          </div>
          <span className="text-[15px] font-extrabold text-[#075a92]">${fee}</span>
        </Card>

        <div>
          <p className="text-[14px] font-bold">Select date · October 2026</p>
          <div className="no-scrollbar -mx-5 mt-2.5 flex gap-2.5 overflow-x-auto px-5">
            {days.map((x) => {
              const on = draft.date === x.full;
              return (
                <button key={x.n} onClick={() => actions.setDraft({ date: x.full })} className={`flex w-14 shrink-0 flex-col items-center gap-1 rounded-2xl border py-3 transition ${on ? "border-transparent bg-gradient-to-b from-[#24d4df] to-[#3ba5ff] text-white shadow-lg shadow-[#24d4df]/35" : "border-white bg-white/75 backdrop-blur"}`}>
                  <span className={`text-[11px] ${on ? "text-white/85" : "text-muted"}`}>{x.d}</span>
                  <span className="text-[18px] font-extrabold">{x.n}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <p className="text-[14px] font-bold">Available time</p>
          <div className="mt-2.5 grid grid-cols-4 gap-2">
            {slots.map((s) => {
              const off = unavailable.includes(s);
              const on = draft.time === s;
              return (
                <button
                  key={s}
                  disabled={off}
                  onClick={() => actions.setDraft({ time: s })}
                  className={`rounded-full border py-2 text-[11.5px] font-semibold transition ${off ? "border-transparent bg-[#e6eef4] text-[#a9bac7] line-through" : on ? "border-transparent bg-gradient-to-r from-[#24d4df] to-[#3ba5ff] text-white shadow-md shadow-[#24d4df]/30" : "border-white bg-white/75 backdrop-blur"}`}
                >
                  {s}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5 rounded-full border border-white bg-white/70 p-1 backdrop-blur">
          {(["In-Clinic", "Video"] as const).map((m) => (
            <button key={m} onClick={() => actions.setDraft({ mode: m })} className={`flex items-center justify-center gap-2 rounded-full py-3 text-[13.5px] font-semibold transition ${draft.mode === m ? "bg-gradient-to-r from-[#24d4df] to-[#3ba5ff] text-white shadow-md shadow-[#24d4df]/30" : "text-muted"}`}>
              {m === "Video" ? <Video size={16} /> : <Building size={16} />} {m}
            </button>
          ))}
        </div>

        <div>
          <p className="text-[14px] font-bold">Treatment</p>
          <div className="no-scrollbar -mx-5 mt-2.5 flex gap-2 overflow-x-auto px-5">
            {treatments.map((x) => (
              <Chip key={x.id} active={draft.treatment === x.id} onClick={() => actions.setDraft({ treatment: x.id })} className="py-1.5">
                {x.name}
              </Chip>
            ))}
          </div>
        </div>

        <textarea
          value={draft.notes}
          onChange={(e) => actions.setDraft({ notes: e.target.value })}
          rows={3}
          placeholder="Notes for the dentist (optional)"
          className="w-full resize-none rounded-3xl border border-white bg-white/75 p-4 text-[13.5px] outline-none backdrop-blur placeholder:text-[#9fb3c3] focus:border-[#24d4df]"
        />

        <Card className="flex items-center justify-between p-4">
          <div>
            <p className="text-[12px] text-muted">Total</p>
            <p className="text-[24px] font-extrabold text-[#075a92]">${fee + t.price}</p>
          </div>
          <p className="text-right text-[11.5px] text-muted">
            {t.name}
            <br />
            {draft.date} · {draft.time}
          </p>
        </Card>

        <PrimaryButton onClick={() => router.push(to("/payment"))}>Confirm Booking</PrimaryButton>
      </div>
    </div>
  );
}
