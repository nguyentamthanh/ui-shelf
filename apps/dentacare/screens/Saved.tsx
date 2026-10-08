"use client";

import { useState } from "react";
import Link from "next/link";
import Header from "../components/Header";
import { Tooth, TreatIcon } from "../components/Art3D";
import DentistCard, { SaveHeart } from "../components/DentistCard";
import { dentistById, treatmentById } from "../lib/data";
import { useStore } from "../lib/store";
import { to } from "../lib/routes";

export default function Saved() {
  const dents = useStore((s) => s.savedDentists);
  const treats = useStore((s) => s.savedTreatments);
  const [tab, setTab] = useState<"Dentists" | "Treatments">("Dentists");
  const empty = (tab === "Dentists" ? dents : treats).length === 0;

  return (
    <div className="pb-4">
      <Header title="Saved" back={false} />
      <div className="mx-5 grid grid-cols-2 rounded-full border border-white bg-white/70 p-1 backdrop-blur">
        {(["Dentists", "Treatments"] as const).map((t) => (
          <button key={t} onClick={() => setTab(t)} className={`rounded-full py-2.5 text-[13px] font-semibold transition ${tab === t ? "bg-gradient-to-r from-[#24d4df] to-[#3ba5ff] text-white shadow-md shadow-[#24d4df]/30" : "text-muted"}`}>
            {t} · {t === "Dentists" ? dents.length : treats.length}
          </button>
        ))}
      </div>

      <div key={tab} className="animate-page mt-4 px-5">
        {tab === "Dentists" && <div className="space-y-3">{dents.map((id) => <DentistCard key={id} d={dentistById(id)} />)}</div>}
        {tab === "Treatments" && (
          <div className="grid grid-cols-2 gap-3">
            {treats.map((id) => {
              const t = treatmentById(id);
              return (
                <Link key={id} href={`${to("/treatment")}#${id}`} className="relative flex flex-col items-center rounded-[28px] border border-white bg-white/75 px-3 pb-4 pt-5 text-center backdrop-blur">
                  <SaveHeart id={id} kind="treatment" className="absolute right-2 top-2 size-8" />
                  <TreatIcon kind={t.id} size={68} />
                  <p className="mt-2 text-[13.5px] font-bold">{t.name}</p>
                  <p className="text-[12px] font-bold text-[#1aa7d9]">${t.price}</p>
                </Link>
              );
            })}
          </div>
        )}
        {empty && (
          <div className="flex flex-col items-center py-14 text-center">
            <div className="dc-float">
              <Tooth size={110} />
            </div>
            <p className="mt-3 text-[18px] font-extrabold text-[#075a92]">Nothing saved yet</p>
            <p className="mt-1 max-w-[230px] text-[12.5px] text-muted">Tap the heart on a dentist or treatment to keep it here.</p>
            <Link href={to(tab === "Dentists" ? "/dentists" : "/treatments")} className="mt-5 rounded-full bg-gradient-to-r from-[#24d4df] to-[#3ba5ff] px-6 py-3 text-[14px] font-semibold text-white shadow-lg shadow-[#24d4df]/30">
              Explore {tab.toLowerCase()}
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
