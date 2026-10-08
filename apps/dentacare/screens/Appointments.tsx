"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CalendarX2, Video } from "lucide-react";
import Header from "../components/Header";
import { BottomSheet } from "../components/Overlay";
import Photo from "../components/Photo";
import { Badge, Card, GlassButton, PrimaryButton } from "../components/ui";
import { useToast } from "../components/Toast";
import { dentistById, treatmentById } from "../lib/data";
import { actions, useStore } from "../lib/store";
import { to } from "../lib/routes";

const tabs = ["Upcoming", "Completed", "Cancelled"] as const;

export default function Appointments() {
  const router = useRouter();
  const toast = useToast();
  const all = useStore((s) => s.appointments);
  const [tab, setTab] = useState<(typeof tabs)[number]>("Upcoming");
  const [cancelId, setCancelId] = useState<number | null>(null);
  const list = all.filter((a) => a.status === tab);

  return (
    <div className="pb-4">
      <Header title="Appointments" back={false} />
      <div className="mx-5 grid grid-cols-3 rounded-full border border-white bg-white/70 p-1 backdrop-blur">
        {tabs.map((t) => (
          <button key={t} onClick={() => setTab(t)} className={`rounded-full py-2.5 text-[12.5px] font-semibold transition ${tab === t ? "bg-gradient-to-r from-[#24d4df] to-[#3ba5ff] text-white shadow-md shadow-[#24d4df]/30" : "text-muted"}`}>
            {t}
          </button>
        ))}
      </div>

      <div key={tab} className="animate-page mt-4 px-5">
        {list.map((a, i) => {
          const d = dentistById(a.dentistId);
          return (
            <div key={a.id} className="relative flex gap-3 pb-4">
              <div className="flex flex-col items-center">
                <span className="mt-5 size-3 rounded-full bg-gradient-to-br from-[#24d4df] to-[#3ba5ff] ring-4 ring-[#24d4df]/20" />
                {i < list.length - 1 && <span className="mt-1 w-0.5 flex-1 bg-[#cfe9f7]" />}
              </div>
              <Card className="flex-1 p-3.5">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-[12px] font-bold text-[#0b7bc0]">
                    {a.date} · {a.time}
                  </p>
                  <Badge kind={a.status === "Upcoming" ? "upcoming" : a.status === "Completed" ? "completed" : "cancelled"}>{a.status}</Badge>
                </div>
                <div className="mt-2.5 flex items-center gap-3">
                  <Photo id={d.photo} w={150} className="size-12 shrink-0 rounded-xl" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[14px] font-bold">{d.name}</p>
                    <p className="truncate text-[12px] text-muted">{treatmentById(a.treatment).name} · {a.mode}</p>
                  </div>
                  <p className="text-[14px] font-extrabold text-[#075a92]">${a.price}</p>
                </div>
                {a.status === "Upcoming" && (
                  <div className="mt-3 flex gap-2">
                    {a.mode === "Video" && (
                      <Link href={to("/video")} className="flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#24d4df] to-[#3ba5ff] px-4 py-2 text-[12px] font-semibold text-white">
                        <Video size={14} /> Join
                      </Link>
                    )}
                    <button onClick={() => { actions.setDraft({ dentistId: a.dentistId, treatment: a.treatment }); router.push(to("/book")); }} className="rounded-full border border-white bg-white px-4 py-2 text-[12px] font-semibold text-[#075a92]">
                      Reschedule
                    </button>
                    <button onClick={() => setCancelId(a.id)} className="rounded-full px-3 py-2 text-[12px] font-semibold text-[#d9455a]">
                      Cancel
                    </button>
                  </div>
                )}
                {a.status === "Completed" && (
                  <button onClick={() => { actions.setDraft({ dentistId: a.dentistId, treatment: a.treatment }); router.push(to("/book")); }} className="mt-3 rounded-full border border-white bg-white px-4 py-2 text-[12px] font-semibold text-[#075a92]">
                    Book again
                  </button>
                )}
              </Card>
            </div>
          );
        })}
        {list.length === 0 && (
          <div className="flex flex-col items-center py-16 text-center">
            <span className="grid size-16 place-items-center rounded-3xl bg-[#e0f3ff] text-[#1aa7d9]">
              <CalendarX2 size={30} />
            </span>
            <p className="mt-3 text-[16px] font-bold">No {tab.toLowerCase()} appointments</p>
            <p className="mt-1 text-[12.5px] text-muted">Your visits will show up here.</p>
          </div>
        )}
      </div>

      <BottomSheet open={cancelId !== null} onClose={() => setCancelId(null)}>
        <h3 className="text-[18px] font-bold">Cancel appointment?</h3>
        <p className="mt-1 text-[13px] text-muted">Free cancellation up to 24 hours before your visit.</p>
        <div className="mt-5 space-y-2.5">
          <PrimaryButton
            onClick={() => {
              if (cancelId !== null) actions.cancel(cancelId);
              setCancelId(null);
              toast("Appointment cancelled");
            }}
            className="bg-none! bg-[#e5485e]!"
          >
            Yes, cancel
          </PrimaryButton>
          <GlassButton onClick={() => setCancelId(null)}>Keep appointment</GlassButton>
        </div>
      </BottomSheet>
    </div>
  );
}
