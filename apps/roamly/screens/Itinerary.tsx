"use client";

import { useState } from "react";
import Link from "next/link";
import { Car, ChevronDown, Clock, MapPin, Moon, MoreHorizontal, Plus, Sun, Sunrise, Trash2, Wallet } from "lucide-react";
import Header from "../components/Header";
import MiniMap from "../components/MiniMap";
import { BottomSheet } from "../components/Overlay";
import Photo from "../components/Photo";
import { Chip, PrimaryButton } from "../components/ui";
import { useToast } from "../components/Toast";
import { P, itinerary as initial, type Activity, type Day } from "../lib/data";
import { to } from "../lib/routes";

const slotIcon = { Morning: Sunrise, Afternoon: Sun, Evening: Moon };
const slots = ["Morning", "Afternoon", "Evening"] as const;
const tabs = ["Itinerary", "Map", "Notes"] as const;

export default function Itinerary() {
  const toast = useToast();
  const [days, setDays] = useState<Day[]>(initial);
  const [open, setOpen] = useState<number[]>([1, 2]);
  const [tab, setTab] = useState<(typeof tabs)[number]>("Itinerary");
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState({ title: "", day: 1, slot: "Morning" as Activity["slot"] });
  const [notes, setNotes] = useState("Pack reef-safe sunscreen 🌊\nBook Locavore 2 weeks ahead\nCash for temple sarong rental");

  const remove = (day: number, id: number) => {
    setDays((ds) => ds.map((d) => (d.day === day ? { ...d, activities: d.activities.filter((a) => a.id !== id) } : d)));
    toast("Activity removed");
  };

  const add = () => {
    if (!form.title.trim()) return;
    const a: Activity = { id: Date.now(), slot: form.slot, title: form.title.trim(), place: "Bali", time: form.slot === "Morning" ? "09:00" : form.slot === "Afternoon" ? "14:00" : "19:00", image: P.baliAerial };
    const order = (s: Activity["slot"]) => slots.indexOf(s);
    setDays((ds) =>
      ds.map((d) => (d.day === form.day ? { ...d, activities: [...d.activities, a].sort((x, y) => order(x.slot) - order(y.slot)) } : d)),
    );
    setOpen((o) => (o.includes(form.day) ? o : [...o, form.day]));
    setAdding(false);
    setForm({ ...form, title: "" });
    toast(`Added to Day ${form.day}`);
  };

  return (
    <div className="relative flex min-h-full flex-col">
      <Header
        title="Bali Adventure"
        subtitle="May 20 – 27 · 2 travelers"
        right={
          <Link href={to("/budget")} className="grid size-10 place-items-center rounded-full hover:bg-gray-100" aria-label="Budget">
            <Wallet size={19} />
          </Link>
        }
      />

      <div className="mx-5 flex rounded-full bg-[#f0f1f3] p-1">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`flex-1 rounded-full py-2 text-[13px] font-semibold transition ${tab === t ? "bg-white text-brand shadow-sm" : "text-muted"}`}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === "Map" && (
        <div className="animate-page px-5 pt-5">
          <MiniMap className="h-[300px]" label="Day 1 – 3 route" />
          <div className="mt-4 space-y-2">
            {days.map((d) => (
              <div key={d.day} className="flex items-center gap-3 rounded-2xl border border-line bg-white p-3">
                <span className="grid size-8 place-items-center rounded-full bg-brand text-[12px] font-bold text-white">{d.day}</span>
                <div className="flex-1">
                  <p className="text-[13.5px] font-semibold">{d.title}</p>
                  <p className="text-[11.5px] text-muted">{d.activities.length} stops</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "Notes" && (
        <div className="animate-page px-5 pt-5">
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={10}
            className="w-full resize-none rounded-2xl border border-line bg-white p-4 text-[14px] leading-relaxed outline-none focus:border-brand"
          />
          <p className="mt-2 text-[11.5px] text-muted">Notes are shared with everyone on this trip.</p>
        </div>
      )}

      {tab === "Itinerary" && (
        <div className="animate-page px-5 pb-28 pt-5">
          {days.map((d) => {
            const isOpen = open.includes(d.day);
            return (
              <div key={d.day} className="relative pl-6">
                <span className="absolute left-[7px] top-6 h-[calc(100%-12px)] w-0.5 bg-brand/15" />
                <span className="absolute left-0 top-1.5 grid size-4 place-items-center rounded-full bg-brand ring-4 ring-brand/15" />
                <button
                  onClick={() => setOpen((o) => (isOpen ? o.filter((x) => x !== d.day) : [...o, d.day]))}
                  className="flex w-full items-center justify-between pb-3 text-left"
                >
                  <div>
                    <p className="text-[11.5px] font-semibold text-brand">
                      Day {d.day} · {d.date}
                    </p>
                    <p className="text-[17px] font-bold tracking-tight">{d.title}</p>
                  </div>
                  <ChevronDown size={20} className={`text-muted transition ${isOpen ? "rotate-180" : ""}`} />
                </button>

                {isOpen && (
                  <div className="animate-page space-y-3 pb-6">
                    {d.activities.map((a) => {
                      const Icon = slotIcon[a.slot];
                      return (
                        <div key={a.id}>
                          <p className="mb-1.5 flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-wide text-muted">
                            <Icon size={13} /> {a.slot}
                          </p>
                          <div className="group flex gap-3 rounded-2xl border border-line bg-white p-2.5 shadow-sm">
                            <Photo id={a.image} w={200} className="size-[68px] shrink-0 rounded-xl" />
                            <div className="min-w-0 flex-1 py-0.5">
                              <p className="text-[14px] font-semibold leading-tight">{a.title}</p>
                              <p className="mt-1 flex items-center gap-1 text-[11.5px] text-muted">
                                <MapPin size={11} /> {a.place}
                              </p>
                              <p className="mt-0.5 flex items-center gap-1 text-[11.5px] text-muted">
                                <Clock size={11} /> {a.time}
                              </p>
                            </div>
                            <div className="flex flex-col justify-between">
                              <button onClick={() => toast("Drag to reorder — coming soon")} className="text-muted hover:text-ink" aria-label="More">
                                <MoreHorizontal size={18} />
                              </button>
                              <button onClick={() => remove(d.day, a.id)} className="text-muted opacity-60 hover:text-rose-500 group-hover:opacity-100" aria-label="Remove">
                                <Trash2 size={15} />
                              </button>
                            </div>
                          </div>
                          {a.transport && (
                            <p className="ml-3 mt-2 inline-flex items-center gap-1.5 rounded-full bg-[#14b8a6]/10 px-2.5 py-1 text-[11px] font-medium text-[#0f8f82]">
                              <Car size={12} /> {a.transport}
                            </p>
                          )}
                        </div>
                      );
                    })}
                    {d.activities.length === 0 && <p className="rounded-2xl border border-dashed border-line p-4 text-center text-[12.5px] text-muted">Free day — add something fun!</p>}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {tab === "Itinerary" && (
        <div className="pointer-events-none sticky bottom-6 mt-auto flex justify-center">
          <button
            onClick={() => setAdding(true)}
            className="pointer-events-auto flex items-center gap-2 rounded-full bg-brand px-6 py-3.5 text-[14px] font-semibold text-white shadow-xl shadow-brand/40 transition hover:bg-brand-dark active:scale-95"
          >
            <Plus size={18} /> Add Activity
          </button>
        </div>
      )}

      <BottomSheet open={adding} onClose={() => setAdding(false)}>
        <h3 className="text-[18px] font-bold">Add activity</h3>
        <input
          autoFocus
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          onKeyDown={(e) => e.key === "Enter" && add()}
          placeholder="e.g. Sunrise trek at Mount Batur"
          className="mt-4 w-full rounded-2xl border border-line px-4 py-3.5 text-[14px] outline-none focus:border-brand"
        />
        <p className="mt-4 text-[12.5px] font-semibold text-muted">Day</p>
        <div className="mt-2 flex gap-2">
          {days.map((d) => (
            <Chip key={d.day} active={form.day === d.day} onClick={() => setForm({ ...form, day: d.day })}>
              Day {d.day}
            </Chip>
          ))}
        </div>
        <p className="mt-4 text-[12.5px] font-semibold text-muted">Time of day</p>
        <div className="mt-2 flex gap-2">
          {slots.map((s) => (
            <Chip key={s} active={form.slot === s} onClick={() => setForm({ ...form, slot: s })}>
              {s}
            </Chip>
          ))}
        </div>
        <PrimaryButton onClick={add} className="mt-6">
          Add to itinerary
        </PrimaryButton>
      </BottomSheet>
    </div>
  );
}
