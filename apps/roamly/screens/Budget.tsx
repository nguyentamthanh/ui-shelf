"use client";

import { useState } from "react";
import { Bed, Bus, Plus, ShoppingBag, Ticket, Utensils } from "lucide-react";
import Header from "../components/Header";
import { BottomSheet } from "../components/Overlay";
import Photo from "../components/Photo";
import { Chip, PrimaryButton, SectionTitle } from "../components/ui";
import { useToast } from "../components/Toast";
import { P, budget as initial } from "../lib/data";

const icons: Record<string, typeof Bed> = {
  Accommodation: Bed,
  "Food & Drinks": Utensils,
  Transportation: Bus,
  Activities: Ticket,
  Shopping: ShoppingBag,
};

function Ring({ pct }: { pct: number }) {
  const r = 34;
  const c = 2 * Math.PI * r;
  return (
    <svg width="88" height="88" viewBox="0 0 88 88" className="-rotate-90">
      <circle cx="44" cy="44" r={r} fill="none" stroke="white" strokeOpacity="0.25" strokeWidth="9" />
      <circle
        cx="44"
        cy="44"
        r={r}
        fill="none"
        stroke="white"
        strokeWidth="9"
        strokeLinecap="round"
        strokeDasharray={c}
        strokeDashoffset={c * (1 - Math.min(pct, 1))}
        className="transition-all duration-700"
      />
    </svg>
  );
}

export default function Budget() {
  const toast = useToast();
  const [cats, setCats] = useState(initial.categories);
  const [recent, setRecent] = useState(initial.recent);
  const [adding, setAdding] = useState(false);
  const [amount, setAmount] = useState("");
  const [title, setTitle] = useState("");
  const [cat, setCat] = useState(initial.categories[1].name);

  const spent = cats.reduce((s, c) => s + c.spent, 0);
  const pct = spent / initial.total;

  const add = () => {
    const value = Number(amount);
    if (!value) return;
    setCats((cs) => cs.map((c) => (c.name === cat ? { ...c, spent: c.spent + value } : c)));
    setRecent((r) => [{ title: title.trim() || cat, cat, date: "Today", amount: value, image: P.baliAerial }, ...r]);
    setAdding(false);
    setAmount("");
    setTitle("");
    toast(`$${value} added to ${cat}`);
  };

  return (
    <div className="pb-8">
      <Header title="Bali Adventure" subtitle="May 20 – 27" />

      <div className="px-5">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#3a86ff] via-[#2f74f0] to-[#1f5fd6] p-5 text-white shadow-xl shadow-brand/30">
          <div className="absolute -right-10 -top-10 size-40 rounded-full bg-white/10" />
          <div className="absolute -bottom-16 left-10 size-40 rounded-full bg-[#ff8a3d]/25 blur-2xl" />
          <div className="relative flex items-center justify-between">
            <div>
              <p className="text-[12.5px] text-white/80">Total spent</p>
              <p className="mt-1 text-[34px] font-extrabold leading-none tracking-tight">${spent.toLocaleString()}</p>
              <p className="mt-2 text-[12.5px] text-white/80">of ${initial.total.toLocaleString()} budget</p>
              <p className="mt-3 inline-flex rounded-full bg-white/20 px-2.5 py-1 text-[11px] font-semibold backdrop-blur">
                ${(initial.total - spent).toLocaleString()} left · 4 days to go
              </p>
            </div>
            <div className="relative grid place-items-center">
              <Ring pct={pct} />
              <span className="absolute text-[17px] font-bold">{Math.round(pct * 100)}%</span>
            </div>
          </div>
        </div>

        <div className="mt-6">
          <SectionTitle title="Budget breakdown" />
          <div className="mt-3 space-y-3 rounded-3xl border border-line bg-white p-4">
            {cats.map((c) => {
              const Icon = icons[c.name];
              const p = c.spent / c.budget;
              return (
                <div key={c.name}>
                  <div className="flex items-center gap-3">
                    <span className="grid size-9 place-items-center rounded-xl" style={{ backgroundColor: `${c.color}18`, color: c.color }}>
                      <Icon size={17} />
                    </span>
                    <div className="flex-1">
                      <div className="flex justify-between text-[13px]">
                        <span className="font-semibold">{c.name}</span>
                        <span className={`font-semibold ${p > 1 ? "text-rose-500" : ""}`}>{Math.round(p * 100)}%</span>
                      </div>
                      <p className="text-[11.5px] text-muted">
                        ${c.spent} of ${c.budget}
                      </p>
                    </div>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-gray-100">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{ width: `${Math.min(p, 1) * 100}%`, backgroundColor: p > 1 ? "#f43f5e" : c.color }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-6">
          <SectionTitle title="Recent expenses" action="+ Add" onAction={() => setAdding(true)} />
          <div className="mt-3 space-y-2">
            {recent.map((e, i) => (
              <div key={`${e.title}-${i}`} className="flex items-center gap-3 rounded-2xl border border-line bg-white p-2.5">
                <Photo id={e.image} w={120} className="size-11 shrink-0 rounded-xl" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13.5px] font-semibold">{e.title}</p>
                  <p className="text-[11.5px] text-muted">
                    {e.cat} · {e.date}
                  </p>
                </div>
                <p className="text-[14px] font-bold">-${e.amount}</p>
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={() => setAdding(true)}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-full border border-dashed border-brand/50 py-3.5 text-[14px] font-semibold text-brand hover:bg-brand-soft"
        >
          <Plus size={17} /> Add expense
        </button>
      </div>

      <BottomSheet open={adding} onClose={() => setAdding(false)}>
        <h3 className="text-[18px] font-bold">New expense</h3>
        <div className="mt-4 flex items-center rounded-2xl border border-line px-4 focus-within:border-brand">
          <span className="text-[24px] font-bold text-muted">$</span>
          <input
            autoFocus
            inputMode="decimal"
            value={amount}
            onChange={(e) => setAmount(e.target.value.replace(/[^\d.]/g, ""))}
            placeholder="0"
            className="w-full bg-transparent px-2 py-3 text-[28px] font-bold outline-none"
          />
        </div>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What was it for?"
          className="mt-3 w-full rounded-2xl border border-line px-4 py-3.5 text-[14px] outline-none focus:border-brand"
        />
        <div className="mt-4 flex flex-wrap gap-2">
          {cats.map((c) => (
            <Chip key={c.name} active={cat === c.name} onClick={() => setCat(c.name)} className="py-1.5">
              {c.name}
            </Chip>
          ))}
        </div>
        <PrimaryButton onClick={add} className="mt-6">
          Add expense
        </PrimaryButton>
      </BottomSheet>
    </div>
  );
}
