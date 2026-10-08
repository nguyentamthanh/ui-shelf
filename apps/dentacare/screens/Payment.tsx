"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, CreditCard, ShieldCheck, Smartphone, Tag } from "lucide-react";
import Header from "../components/Header";
import { Card, PrimaryButton } from "../components/ui";
import { useToast } from "../components/Toast";
import { dentistById, treatmentById } from "../lib/data";
import { actions, useStore } from "../lib/store";
import { to } from "../lib/routes";

const methods = [
  { id: "apple", label: "Apple Pay", sub: "Fast & secure", icon: Smartphone },
  { id: "card", label: "Credit / Debit Card", sub: "Visa •••• 4242", icon: CreditCard },
  { id: "insurance", label: "Insurance", sub: "Delta Dental PPO", icon: ShieldCheck },
] as const;

export default function Payment() {
  const router = useRouter();
  const toast = useToast();
  const draft = useStore((s) => s.draft);
  const [method, setMethod] = useState<(typeof methods)[number]["id"]>("card");
  const [code, setCode] = useState("");
  const [promo, setPromo] = useState(false);
  const [busy, setBusy] = useState(false);

  const d = dentistById(draft.dentistId);
  const t = treatmentById(draft.treatment);
  const consult = draft.mode === "Video" ? Math.round(d.price * 0.8) : d.price;
  const sub = consult + t.price;
  const discount = promo ? Math.round(sub * 0.1) : 0;
  const insurance = method === "insurance" ? Math.round(sub * 0.4) : 0;
  const tax = Math.round((sub - discount - insurance) * 0.08);
  const total = sub - discount - insurance + tax;

  const apply = () => {
    if (!code.trim()) return toast("Enter a promo code");
    setPromo(true);
    toast("Promo applied — 10% off");
  };

  const pay = () => {
    setBusy(true);
    setTimeout(() => {
      actions.book(total);
      router.push(to("/confirmed"));
    }, 1100);
  };

  const row = (l: string, v: string, strong?: boolean, green?: boolean) => (
    <div className={`flex justify-between text-[13.5px] ${strong ? "border-t border-[#d9ecf8] pt-3 text-[16px] font-extrabold" : ""} ${green ? "text-[#16915f]" : ""}`}>
      <span className={strong || green ? "" : "text-muted"}>{l}</span>
      <span className={strong ? "text-[#075a92]" : "font-semibold"}>{v}</span>
    </div>
  );

  return (
    <div className="pb-6">
      <Header title="Payment & Checkout" />
      <div className="space-y-5 px-5">
        <Card className="space-y-2.5 p-4">
          <p className="text-[14px] font-bold">Cost breakdown</p>
          {row(t.name, `$${t.price}`)}
          {row(`Consultation · ${draft.mode}`, `$${consult}`)}
          {promo && row("Promo SMILE10", `-$${discount}`, false, true)}
          {insurance > 0 && row("Insurance covers 40%", `-$${insurance}`, false, true)}
          {row("Tax (8%)", `$${tax}`)}
          {row("Total", `$${total}`, true)}
        </Card>

        <div>
          <p className="text-[14px] font-bold">Payment method</p>
          <div className="mt-2.5 space-y-2.5">
            {methods.map(({ id, label, sub: s, icon: Icon }) => {
              const on = method === id;
              return (
                <button key={id} onClick={() => setMethod(id)} className={`flex w-full items-center gap-3 rounded-2xl border p-3.5 text-left transition ${on ? "border-[#24d4df] bg-white shadow-lg shadow-[#24d4df]/20" : "border-white bg-white/70 backdrop-blur"}`}>
                  <span className="grid size-10 place-items-center rounded-xl bg-[#eaf6ff] text-[#1aa7d9]">
                    <Icon size={19} />
                  </span>
                  <span className="flex-1">
                    <span className="block text-[14px] font-semibold">{label}</span>
                    <span className="block text-[11.5px] text-muted">{s}</span>
                  </span>
                  <span className={`grid size-5 place-items-center rounded-full border-2 ${on ? "border-transparent bg-gradient-to-br from-[#24d4df] to-[#3ba5ff] text-white" : "border-[#cfe3f0]"}`}>{on && <Check size={11} strokeWidth={3.5} />}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex gap-2">
          <label className="flex flex-1 items-center gap-2 rounded-full border border-white bg-white/75 px-4 py-3 backdrop-blur focus-within:border-[#24d4df]">
            <Tag size={16} className="text-muted" />
            <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="Promo code (try SMILE10)" className="flex-1 bg-transparent text-[13.5px] outline-none placeholder:text-[#9fb3c3]" />
          </label>
          <button onClick={apply} className="rounded-full bg-[#075a92] px-5 text-[13px] font-semibold text-white">
            Apply
          </button>
        </div>

        <PrimaryButton onClick={pay} disabled={busy}>
          {busy ? "Processing…" : `Pay and Confirm · $${total}`}
        </PrimaryButton>
        <p className="text-center text-[11.5px] text-muted">Demo checkout — no payment is taken.</p>
      </div>
    </div>
  );
}
