"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { CircleCheck, ChevronLeft, Clock, HeartPulse, Share2 } from "lucide-react";
import { Sparkle, Tooth } from "../components/Art3D";
import { SaveHeart } from "../components/DentistCard";
import { Card, PrimaryButton } from "../components/ui";
import { useToast } from "../components/Toast";
import { dentists, treatmentById, type Treatment } from "../lib/data";
import { actions } from "../lib/store";
import { to } from "../lib/routes";

export default function TreatmentDetail() {
  const router = useRouter();
  const toast = useToast();
  const [t, setT] = useState<Treatment>(treatmentById("whitening"));
  const [after, setAfter] = useState(true);

  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) setT(treatmentById(id));
  }, []);

  const book = () => {
    const d = dentists.find((x) => x.treatments.includes(t.id)) ?? dentists[0];
    actions.setDraft({ treatment: t.id, dentistId: d.id });
    router.push(`${to("/book")}#${d.id}`);
  };

  return (
    <div className="relative">
      <div className="relative h-[330px] overflow-hidden bg-gradient-to-b from-[#bfe9ff] via-[#d9f3ff] to-[#f7fbff]">
        <div className="absolute left-1/2 top-[55%] size-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8af5ff]/55 blur-3xl" />
        <svg viewBox="0 0 390 330" className="absolute inset-0 h-full w-full" aria-hidden>
          <ellipse cx="195" cy="185" rx="150" ry="40" fill="none" stroke="#24d4df" strokeWidth="2.4" opacity="0.8" transform="rotate(-14 195 185)" />
          <circle cx="195" cy="170" r="108" fill="#fff" opacity="0.3" stroke="#fff" strokeWidth="2" />
          <Sparkle x={86} y={96} s={1.5} />
          <Sparkle x={310} y={120} s={1.1} delay={0.8} />
          <Sparkle x={290} y={250} s={1.3} delay={1.4} color="#fff" />
          <rect x="262" y="198" width="82" height="16" rx="8" fill="#24d4df" transform="rotate(-38 303 206)" />
          <circle cx="332" cy="170" r="12" fill="#8af5ff" opacity="0.9" />
        </svg>
        <div className="dc-float absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2">
          <Tooth size={190} />
        </div>
        <div className="absolute inset-x-4 top-4 flex items-center gap-2 md:top-12">
          <button onClick={() => router.back()} className="grid size-10 place-items-center rounded-full border border-white bg-white/80 backdrop-blur" aria-label="Back">
            <ChevronLeft size={22} />
          </button>
          <span className="flex-1" />
          <button onClick={() => toast("Link copied")} className="grid size-10 place-items-center rounded-full border border-white bg-white/80 backdrop-blur" aria-label="Share">
            <Share2 size={17} />
          </button>
          <SaveHeart id={t.id} kind="treatment" className="size-10" />
        </div>
      </div>

      <div className="relative -mt-6 px-5 pb-28">
        <Card className="p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h1 className="text-[24px] font-extrabold leading-tight tracking-tight text-[#075a92]">{t.name}</h1>
              <p className="mt-1 text-[13px] text-muted">{t.desc}</p>
            </div>
            <p className="text-right text-[11px] text-muted">
              from
              <span className="block text-[24px] font-extrabold leading-none text-[#075a92]">${t.price}</span>
            </p>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <div className="flex items-center gap-2.5 rounded-2xl bg-[#eaf6ff] p-3">
              <Clock size={18} className="text-[#1aa7d9]" />
              <div>
                <p className="text-[10.5px] text-muted">Duration</p>
                <p className="text-[13px] font-bold">{t.duration}</p>
              </div>
            </div>
            <div className="flex items-center gap-2.5 rounded-2xl bg-[#eaf6ff] p-3">
              <HeartPulse size={18} className="text-[#1aa7d9]" />
              <div>
                <p className="text-[10.5px] text-muted">Recovery</p>
                <p className="text-[13px] font-bold">{t.recovery}</p>
              </div>
            </div>
          </div>
        </Card>

        <h2 className="mt-5 text-[16px] font-bold">Benefits</h2>
        <ul className="mt-2.5 space-y-2.5">
          {t.benefits.map((b) => (
            <li key={b} className="flex items-center gap-3 rounded-2xl border border-white bg-white/70 p-3 text-[13.5px] font-medium backdrop-blur">
              <CircleCheck size={19} className="text-[#24d4df]" /> {b}
            </li>
          ))}
        </ul>

        <h2 className="mt-5 text-[16px] font-bold">Before &amp; After</h2>
        <div className="mt-2.5 rounded-3xl border border-white bg-white/70 p-3 backdrop-blur">
          <div className="grid grid-cols-2 gap-2.5">
            {[
              { label: "Before", color: "from-[#f3e3b3] to-[#e2c887]", on: !after },
              { label: "After", color: "from-white to-[#d6efff]", on: after },
            ].map((c) => (
              <button key={c.label} onClick={() => setAfter(c.label === "After")} className={`relative grid h-28 place-items-center rounded-2xl bg-gradient-to-br ${c.color} transition ${c.on ? "ring-2 ring-[#24d4df]" : "opacity-70"}`}>
                <Tooth size={70} glow={false} />
                <span className="absolute bottom-2 left-3 rounded-full bg-white/80 px-2.5 py-0.5 text-[11px] font-bold text-[#075a92]">{c.label}</span>
              </button>
            ))}
          </div>
          <p className="mt-2 text-center text-[11.5px] text-muted">Illustration — results vary by patient.</p>
        </div>
      </div>

      <div className="sticky bottom-0 border-t border-white bg-white/80 px-5 pb-6 pt-3 backdrop-blur-xl">
        <PrimaryButton onClick={book}>Book This Treatment</PrimaryButton>
      </div>
    </div>
  );
}
