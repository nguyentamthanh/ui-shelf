"use client";

import { to } from "../lib/routes";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Check, ChevronLeft, ChevronRight, CircleCheck, MapPin } from "lucide-react";
import Header from "../components/Header";
import { Modal } from "../components/Overlay";
import { useToast } from "../components/Toast";
import { timeSlots, user } from "../lib/data";

const DAY = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const BASE = new Date(2026, 8, 24); // 24 Sep 2026

function weekOf(offset: number) {
  const start = new Date(BASE);
  start.setDate(BASE.getDate() - BASE.getDay() + offset * 7);
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    return d;
  });
}

const sameDay = (a: Date, b: Date) => a.toDateString() === b.toDateString();

export default function Schedule() {
  const router = useRouter();
  const toast = useToast();
  const [week, setWeek] = useState(0);
  const [date, setDate] = useState(BASE);
  const [slot, setSlot] = useState(timeSlots[0]);
  const [notes, setNotes] = useState("");
  const [done, setDone] = useState(false);

  const days = useMemo(() => weekOf(week), [week]);
  const monthLabel = days[3].toLocaleDateString("en-US", { month: "long", year: "numeric" });

  return (
    <div className="flex min-h-full flex-col">
      <Header title="Schedule Pickup" />
      <div className="flex flex-1 flex-col px-5 pb-8">
        <h2 className="mt-2 text-[15px] font-bold">Select Date</h2>
        <div className="mt-3 flex items-center justify-between">
          <p className="text-[15px] font-semibold">{monthLabel}</p>
          <div className="flex gap-1">
            <button onClick={() => setWeek((w) => w - 1)} className="grid size-8 place-items-center rounded-full hover:bg-gray-100" aria-label="Previous week">
              <ChevronLeft size={18} />
            </button>
            <button onClick={() => setWeek((w) => w + 1)} className="grid size-8 place-items-center rounded-full hover:bg-gray-100" aria-label="Next week">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
        <div className="mt-3 grid grid-cols-7 text-center">
          {days.map((d) => {
            const active = sameDay(d, date);
            return (
              <button key={d.toISOString()} onClick={() => setDate(d)} className="flex flex-col items-center gap-2">
                <span className="text-[11px] text-muted">{DAY[d.getDay()]}</span>
                <span
                  className={`grid size-10 place-items-center rounded-full text-[14px] font-semibold transition ${
                    active ? "bg-brand text-white shadow-md shadow-green-900/20" : "hover:bg-brand-soft"
                  }`}
                >
                  {d.getDate()}
                </span>
              </button>
            );
          })}
        </div>

        <div className="my-5 h-px bg-line" />

        <h2 className="text-[15px] font-bold">Select Time</h2>
        <div className="mt-3 grid grid-cols-2 gap-3">
          {timeSlots.map((t) => {
            const active = t === slot;
            return (
              <button
                key={t}
                onClick={() => setSlot(t)}
                className={`flex items-center justify-center gap-2 rounded-xl border py-3 text-[13px] font-medium transition ${
                  active ? "border-brand bg-brand-soft text-brand-dark" : "border-line bg-white text-muted hover:border-brand/40"
                }`}
              >
                {active && <CircleCheck size={16} className="text-brand" fill="currentColor" stroke="white" />}
                {t}
              </button>
            );
          })}
        </div>

        <h2 className="mt-6 text-[15px] font-bold">Address</h2>
        <button
          onClick={() => toast("Address book coming soon")}
          className="mt-3 flex items-center gap-3 rounded-xl border border-line bg-white p-3.5 text-left hover:border-brand/40"
        >
          <MapPin size={20} className="text-brand" />
          <div className="flex-1">
            <p className="text-[14px] font-semibold">Home</p>
            <p className="text-[12px] text-muted">{user.address}</p>
          </div>
          <ChevronRight size={18} className="text-muted" />
        </button>

        <h2 className="mt-6 text-[14px] font-medium text-muted">Notes (optional)</h2>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={3}
          placeholder="e.g. Large items, special handling, etc."
          className="mt-2 w-full resize-none rounded-xl border border-line bg-white p-3.5 text-[13px] outline-none placeholder:text-gray-400 focus:border-brand"
        />

        <button
          onClick={() => setDone(true)}
          className="mt-6 w-full rounded-2xl bg-brand py-4 text-[15px] font-semibold text-white shadow-lg shadow-green-900/20 transition hover:bg-brand-dark active:scale-[0.98]"
        >
          Confirm Schedule
        </button>
      </div>

      <Modal open={done} onClose={() => setDone(false)}>
        <div className="mx-auto grid size-16 place-items-center rounded-full bg-brand-soft">
          <span className="grid size-11 place-items-center rounded-full bg-brand text-white">
            <Check size={26} strokeWidth={3} />
          </span>
        </div>
        <h3 className="mt-4 text-[18px] font-bold">Pickup Scheduled!</h3>
        <p className="mt-1 text-[13px] text-muted">
          {date.toLocaleDateString("en-US", { weekday: "long", day: "numeric", month: "long" })}
          <br />
          {slot}
        </p>
        <button
          onClick={() => router.push(to("/track"))}
          className="mt-5 w-full rounded-xl bg-brand py-3 text-[14px] font-semibold text-white hover:bg-brand-dark"
        >
          Track Pickup
        </button>
        <button onClick={() => router.push(to("/home"))} className="mt-2 w-full py-2 text-[13px] font-medium text-muted hover:text-ink">
          Back to Home
        </button>
      </Modal>
    </div>
  );
}
