"use client";

import Link from "next/link";
import Header from "../components/Header";
import { TreatIcon } from "../components/Art3D";
import { SaveHeart } from "../components/DentistCard";
import { treatments } from "../lib/data";
import { to } from "../lib/routes";

export default function Treatments() {
  return (
    <div className="pb-6">
      <Header title="Treatments" subtitle="Care for every smile" />
      <div className="grid grid-cols-2 gap-3 px-5">
        {treatments.map((t) => (
          <Link key={t.id} href={`${to("/treatment")}#${t.id}`} className="relative flex flex-col items-center rounded-[28px] border border-white bg-white/75 px-3 pb-4 pt-5 text-center shadow-[0_8px_30px_-12px_rgba(7,90,146,0.25)] backdrop-blur-xl transition hover:bg-white">
            <SaveHeart id={t.id} kind="treatment" className="absolute right-2 top-2 size-8" />
            <div className="dc-float">
              <TreatIcon kind={t.id} size={76} />
            </div>
            <p className="mt-2 text-[14px] font-bold leading-tight">{t.name}</p>
            <p className="mt-1 line-clamp-2 text-[11.5px] leading-snug text-muted">{t.desc}</p>
            <p className="mt-2 rounded-full bg-[#e0f3ff] px-3 py-1 text-[12px] font-extrabold text-[#0b7bc0]">from ${t.price}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
