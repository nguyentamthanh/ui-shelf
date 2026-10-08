"use client";

import { useState } from "react";
import { Bell, Check, CreditCard, Heart, LoaderCircle, Search } from "lucide-react";
import Header from "../components/Header";
import { CalendarArt, CheckBadge, FolderArt, Shield, Tooth, TreatIcon } from "../components/Art3D";
import { Badge, Card, Chip, Field, GlassButton, PrimaryButton } from "../components/ui";
import { LogoMark } from "../components/Logo";
import { treatments } from "../lib/data";

const palette = [
  ["#075A92", "Deep blue"],
  ["#24D4DF", "Aqua"],
  ["#26C6DA", "Turquoise"],
  ["#8AF5FF", "Cyan glow"],
  ["#C9E9FF", "Sky"],
  ["#EAF6FF", "Powder"],
  ["#17324A", "Navy text"],
  ["#72889A", "Blue-gray"],
];

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-6">
      <p className="mb-2.5 text-[12px] font-bold uppercase tracking-wider text-muted">{title}</p>
      {children}
    </section>
  );
}

export default function Design() {
  const [chip, setChip] = useState("All");
  const [slot, setSlot] = useState("10:30 AM");

  return (
    <div className="px-5 pb-6">
      <Header title="Design System" subtitle="DentaCare UI kit" />

      <div className="flex items-center gap-3">
        <LogoMark size={48} />
        <div>
          <p className="text-[20px] font-extrabold text-[#075a92]">DentaCare</p>
          <p className="text-[12px] text-muted">Dental Booking & Dental-Care App</p>
        </div>
      </div>

      <Section title="Colors">
        <div className="grid grid-cols-4 gap-2.5">
          {palette.map(([hex, name]) => (
            <div key={hex} className="text-center">
              <span className="block h-12 rounded-2xl border border-white shadow-sm" style={{ background: hex }} />
              <p className="mt-1 text-[10.5px] font-semibold">{name}</p>
              <p className="font-mono text-[9.5px] text-muted">{hex}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Typography">
        <Card className="space-y-1 p-4">
          <p className="text-[28px] font-extrabold leading-none text-[#075a92]">Aa · H1 Bold</p>
          <p className="text-[20px] font-bold">H2 Semibold heading</p>
          <p className="text-[15px] font-medium">Section title medium</p>
          <p className="text-[13px] text-muted">Body text, comfortable and readable.</p>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#1aa7d9]">Label</p>
        </Card>
      </Section>

      <Section title="Buttons">
        <div className="space-y-2.5">
          <PrimaryButton>Primary Gradient</PrimaryButton>
          <GlassButton>Glass Button</GlassButton>
          <div className="flex items-center gap-3">
            {[Heart, Bell, Search].map((I, i) => (
              <span key={i} className="grid size-12 place-items-center rounded-full bg-gradient-to-br from-[#24d4df] to-[#3ba5ff] text-white shadow-lg shadow-[#24d4df]/35">
                <I size={20} />
              </span>
            ))}
          </div>
        </div>
      </Section>

      <Section title="Fields, chips & slots">
        <div className="space-y-3">
          <Field placeholder="Search dentists…" />
          <div className="flex flex-wrap gap-2">
            {["All", "Orthodontist", "Cosmetic"].map((c) => (
              <Chip key={c} active={chip === c} onClick={() => setChip(c)} className="py-1.5">
                {c}
              </Chip>
            ))}
          </div>
          <div className="flex gap-2">
            {["9:00 AM", "10:30 AM", "2:30 PM"].map((s) => (
              <button key={s} onClick={() => setSlot(s)} className={`rounded-full border px-4 py-2 text-[12px] font-semibold ${slot === s ? "border-transparent bg-gradient-to-r from-[#24d4df] to-[#3ba5ff] text-white" : "border-white bg-white/75"}`}>
                {s}
              </button>
            ))}
          </div>
        </div>
      </Section>

      <Section title="Badges & states">
        <div className="flex flex-wrap items-center gap-2">
          <Badge kind="upcoming">Upcoming</Badge>
          <Badge kind="completed">Completed</Badge>
          <Badge kind="cancelled">Cancelled</Badge>
          <Badge kind="verified">Verified</Badge>
          <span className="flex items-center gap-1 text-[12px] text-muted">
            <LoaderCircle size={14} className="animate-spin text-[#24d4df]" /> Loading
          </span>
        </div>
        <div className="mt-3 space-y-2">
          <div className="h-3 w-3/4 animate-pulse rounded-full bg-[#d3e9f6]" />
          <div className="h-3 w-1/2 animate-pulse rounded-full bg-[#d3e9f6]" />
        </div>
        <Card className="mt-3 flex items-center gap-3 p-3">
          <CheckBadge size={40} />
          <p className="text-[13px] font-semibold">Success — appointment saved</p>
        </Card>
        <Card className="mt-2.5 flex items-center gap-3 border-[#ffd3d8] p-3">
          <span className="grid size-10 place-items-center rounded-full bg-[#ffe6e8] text-[#e5485e]">!</span>
          <p className="text-[13px] font-semibold text-[#c53a4e]">Error — payment failed, try again</p>
        </Card>
      </Section>

      <Section title="Cards">
        <div className="grid grid-cols-2 gap-3">
          <Card className="flex items-center gap-2.5 p-3">
            <CreditCard size={20} className="text-[#1aa7d9]" />
            <div>
              <p className="text-[12.5px] font-bold">Visa •••• 4242</p>
              <p className="text-[10.5px] text-muted">Expires 08/28</p>
            </div>
          </Card>
          <Card className="flex items-center gap-2 p-3 text-[12.5px] font-semibold">
            <Check size={16} className="text-[#24d4df]" strokeWidth={3} /> Digital X-ray
          </Card>
        </div>
      </Section>

      <Section title="3D icon library">
        <div className="grid grid-cols-4 gap-3">
          {treatments.map((t) => (
            <div key={t.id} className="flex flex-col items-center rounded-2xl border border-white bg-white/70 py-2.5 backdrop-blur">
              <TreatIcon kind={t.id} size={48} />
              <span className="mt-1 text-[10px] font-medium">{t.id}</span>
            </div>
          ))}
        </div>
        <div className="mt-3 flex items-center justify-around rounded-3xl border border-white bg-white/70 py-4 backdrop-blur">
          <Tooth size={60} />
          <Shield size={56} />
          <FolderArt size={56} />
          <CalendarArt size={64} />
        </div>
      </Section>
    </div>
  );
}
