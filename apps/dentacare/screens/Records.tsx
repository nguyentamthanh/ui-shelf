"use client";

import { useState } from "react";
import { FileText, Pill, Receipt, ScanLine } from "lucide-react";
import { FolderArt } from "../components/Art3D";
import Header from "../components/Header";
import { BottomSheet } from "../components/Overlay";
import Photo from "../components/Photo";
import { Chip, GlassButton } from "../components/ui";
import { useToast } from "../components/Toast";
import { P, records, user } from "../lib/data";

const filters = ["All", "X-Ray", "Prescription", "Treatment plan", "Invoice"];
const icon = { "X-Ray": ScanLine, Prescription: Pill, "Treatment plan": FileText, Invoice: Receipt } as const;

export default function Records() {
  const toast = useToast();
  const [f, setF] = useState("All");
  const [open, setOpen] = useState<(typeof records)[number] | null>(null);
  const list = records.filter((r) => f === "All" || r.kind === f);

  return (
    <div className="pb-4">
      <Header title="Dental Records" subtitle={user.name} back={false} />
      <div className="grid grid-cols-3 gap-2.5 px-5">
        {[
          { l: "X-Rays", n: records.filter((r) => r.kind === "X-Ray").length },
          { l: "Plans", n: 1 },
          { l: "Invoices", n: 1 },
        ].map((s) => (
          <div key={s.l} className="flex flex-col items-center rounded-3xl border border-white bg-white/70 py-3 backdrop-blur">
            <FolderArt size={46} />
            <p className="text-[15px] font-extrabold">{s.n}</p>
            <p className="text-[11px] text-muted">{s.l}</p>
          </div>
        ))}
      </div>

      <div className="no-scrollbar mt-4 flex gap-2 overflow-x-auto px-5">
        {filters.map((x) => (
          <Chip key={x} active={f === x} onClick={() => setF(x)} className="py-1.5">
            {x}
          </Chip>
        ))}
      </div>

      <div key={f} className="animate-page mt-3 space-y-2.5 px-5">
        {list.map((r) => {
          const Icon = icon[r.kind as keyof typeof icon];
          return (
            <button key={r.id} onClick={() => setOpen(r)} className="flex w-full items-center gap-3 rounded-3xl border border-white bg-white/70 p-3 text-left shadow-sm backdrop-blur transition hover:bg-white">
              <span className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-[#d6f6ff] to-[#9fdcf7] text-[#075a92]">
                <Icon size={21} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[14px] font-bold">{r.title}</span>
                <span className="block text-[12px] text-muted">{r.kind} · {r.date}</span>
              </span>
            </button>
          );
        })}
      </div>

      <BottomSheet open={!!open} onClose={() => setOpen(null)}>
        {open && (
          <>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#1aa7d9]">{open.kind}</p>
            <h3 className="text-[20px] font-extrabold">{open.title}</h3>
            <p className="text-[12.5px] text-muted">{open.date} · {open.by}</p>
            {open.kind === "X-Ray" && <Photo id={P.xray} w={700} className="mt-4 h-44 rounded-3xl" />}
            {open.kind !== "X-Ray" && (
              <div className="mt-4 space-y-2 rounded-3xl bg-[#eaf6ff] p-4 text-[13px] text-muted">
                <p>• Reviewed by {open.by}</p>
                <p>• Next review in 6 months</p>
                <p>• Shared securely with you only</p>
              </div>
            )}
            <GlassButton onClick={() => toast("Download started")} className="mt-5">
              Download PDF
            </GlassButton>
          </>
        )}
      </BottomSheet>
    </div>
  );
}
