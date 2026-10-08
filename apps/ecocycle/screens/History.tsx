"use client";

import { useState } from "react";
import { ChevronRight, PackageOpen } from "lucide-react";
import Header from "../components/Header";
import { categoryById, historyItems } from "../lib/data";
import { useToast } from "../components/Toast";

const tabs = [
  { id: "all", label: "All" },
  { id: "pickup", label: "Pickup" },
  { id: "dropoff", label: "Drop Off" },
] as const;

type Tab = (typeof tabs)[number]["id"];

export default function History() {
  const toast = useToast();
  const [tab, setTab] = useState<Tab>("all");
  const items = historyItems.filter((h) => tab === "all" || h.type === tab);
  const total = items.reduce((s, h) => s + h.weight, 0);

  return (
    <div className="flex min-h-full flex-col">
      <Header title="History" back={false} />
      <div className="px-5 pb-6">
        <div className="flex rounded-full bg-[#eef2ef] p-1">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex-1 rounded-full py-2 text-[13px] font-semibold transition ${
                tab === t.id ? "bg-brand text-white shadow" : "text-muted hover:text-ink"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <p className="mt-4 text-[12px] text-muted">
          {items.length} records · <span className="font-semibold text-brand">{total.toFixed(1)} kg</span> total
        </p>

        <div className="mt-3 space-y-3">
          {items.map((h) => {
            const c = categoryById(h.category);
            return (
              <button
                key={h.id}
                onClick={() => toast(`${c.name} · ${h.weight} kg · ${h.type === "pickup" ? "Pickup" : "Drop off"}`)}
                className="flex w-full items-center gap-3 rounded-2xl border border-line bg-white p-3.5 text-left shadow-sm transition hover:border-brand/40"
              >
                <span className="grid size-12 place-items-center rounded-full text-white" style={{ backgroundColor: c.color }}>
                  <c.icon size={22} />
                </span>
                <div className="flex-1">
                  <p className="text-[14px] font-semibold">{c.name}</p>
                  <p className="text-[11px] text-muted">
                    {h.date} • {h.time}
                  </p>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <p className="text-[14px] font-semibold">{h.weight} kg</p>
                  <span className="rounded-full bg-brand-soft px-2 py-0.5 text-[10px] font-semibold text-brand">Collected</span>
                </div>
                <ChevronRight size={16} className="text-muted" />
              </button>
            );
          })}
          {items.length === 0 && (
            <div className="flex flex-col items-center py-16 text-muted">
              <PackageOpen size={40} />
              <p className="mt-2 text-[13px]">No records yet</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
