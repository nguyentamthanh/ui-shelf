"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight, Send } from "lucide-react";
import { useToast } from "../components/Toast";
import { datePrompts, personById, promptCategories, type PromptCategory } from "../lib/data";
import { actions } from "../lib/store";
import { to } from "../lib/routes";

const gradients = [
  "from-[#ff8aa3] via-[#ff5f7e] to-[#c06cff]",
  "from-[#ffb199] via-[#ff6f91] to-[#8e7cff]",
  "from-[#a18cff] via-[#8e7cff] to-[#ff5f7e]",
];

export default function Prompts() {
  const router = useRouter();
  const toast = useToast();
  const [cat, setCat] = useState<PromptCategory>("Travel");
  const [i, setI] = useState(0);
  const [id, setId] = useState("olivia");

  useEffect(() => {
    const h = window.location.hash.slice(1);
    if (h) setId(h);
  }, []);

  const list = datePrompts[cat];
  const p = personById(id);

  return (
    <div className={`flex min-h-full flex-col bg-gradient-to-b ${gradients[promptCategories.indexOf(cat) % 3]} px-5 pb-8 transition-colors duration-500 md:pt-11`}>
      <div className="flex h-14 items-center">
        <button onClick={() => router.back()} className="-ml-2 grid size-10 place-items-center rounded-full bg-white/20 text-white backdrop-blur" aria-label="Back">
          <ChevronLeft size={22} />
        </button>
        <h1 className="flex-1 text-center text-[16px] font-bold text-white">Date prompts</h1>
        <span className="size-10" />
      </div>

      <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5">
        {promptCategories.map((c) => (
          <button
            key={c}
            onClick={() => {
              setCat(c);
              setI(0);
            }}
            className={`shrink-0 rounded-full px-4 py-2 text-[13px] font-semibold transition ${cat === c ? "bg-white text-brand shadow-lg" : "bg-white/20 text-white backdrop-blur"}`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="relative mt-8 flex flex-1 items-center">
        <div key={`${cat}-${i}`} className="animate-pop-in w-full rounded-[32px] bg-white p-7 shadow-2xl shadow-black/20">
          <p className="text-[12px] font-bold uppercase tracking-wider text-brand">{cat}</p>
          <p className="mt-4 font-serif text-[29px] font-semibold leading-tight">{list[i]}</p>
          <p className="mt-6 text-[12.5px] text-muted">
            Send to <b className="text-ink">{p.name}</b> to break the ice
          </p>
          <div className="mt-5 flex items-center justify-between">
            <div className="flex gap-1.5">
              {list.map((_, n) => (
                <span key={n} className={`h-1.5 rounded-full transition-all ${n === i ? "w-6 bg-brand" : "w-1.5 bg-gray-200"}`} />
              ))}
            </div>
            <button onClick={() => setI((i + 1) % list.length)} className="flex items-center gap-1 text-[13px] font-semibold text-brand">
              Next <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>

      <button
        onClick={() => {
          actions.ensureMatch(id);
          actions.send(id, { text: list[i] });
          toast("Prompt sent 💌");
          router.push(`${to("/chat")}#${id}`);
        }}
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-white py-4 text-[15px] font-semibold text-brand shadow-xl shadow-black/15 transition active:scale-[0.98]"
      >
        <Send size={17} /> Send prompt
      </button>
    </div>
  );
}
