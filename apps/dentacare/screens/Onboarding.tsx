"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, ChevronLeft } from "lucide-react";
import { TreatIcon } from "../components/Art3D";
import { PrimaryButton } from "../components/ui";
import { onboardingGoals, type TreatmentKind } from "../lib/data";
import { to } from "../lib/routes";

export default function Onboarding() {
  const router = useRouter();
  const [picked, setPicked] = useState<string[]>(["checkup", "whitening"]);
  const toggle = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  return (
    <div className="flex min-h-full flex-col px-6 pb-8">
      <div className="flex h-14 items-center gap-3">
        <button onClick={() => router.back()} className="-ml-1 grid size-10 place-items-center rounded-full border border-white bg-white/70 shadow-sm" aria-label="Back">
          <ChevronLeft size={22} />
        </button>
        <div className="flex-1">
          <p className="text-[11px] font-semibold text-muted">Step 2 of 3</p>
          <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-[#d3e9f6]">
            <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-[#24d4df] to-[#3ba5ff]" />
          </div>
        </div>
        <button onClick={() => router.push(to("/home"))} className="text-[13px] font-medium text-muted hover:text-ink">
          Skip
        </button>
      </div>

      <h1 className="mt-4 text-[28px] font-extrabold leading-tight tracking-tight text-[#075a92]">What are you<br />looking for?</h1>
      <p className="mt-1 text-[13.5px] text-muted">Select all that apply — we&apos;ll personalise your care.</p>

      <div className="mt-6 grid grid-cols-2 gap-3">
        {onboardingGoals.map((g) => {
          const on = picked.includes(g.id);
          return (
            <button
              key={g.id}
              onClick={() => toggle(g.id)}
              className={`relative flex flex-col items-center gap-2 rounded-3xl border p-4 transition ${on ? "border-[#24d4df] bg-white shadow-lg shadow-[#24d4df]/25" : "border-white bg-white/65 backdrop-blur hover:bg-white"}`}
            >
              {on && (
                <span className="absolute right-2.5 top-2.5 grid size-5 place-items-center rounded-full bg-gradient-to-br from-[#24d4df] to-[#3ba5ff] text-white">
                  <Check size={12} strokeWidth={3.5} />
                </span>
              )}
              <TreatIcon kind={g.id as TreatmentKind} size={58} />
              <span className="text-[13.5px] font-semibold">{g.label}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-auto pt-6">
        <PrimaryButton onClick={() => router.push(to("/home"))}>Continue</PrimaryButton>
      </div>
    </div>
  );
}
