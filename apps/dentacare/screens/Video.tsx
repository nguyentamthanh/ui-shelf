"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown, FileText, Mic, MicOff, PhoneOff, Video as VideoIcon, VideoOff, X } from "lucide-react";
import Photo from "../components/Photo";
import { P } from "../lib/data";
import { to } from "../lib/routes";

const fmt = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

export default function Video() {
  const router = useRouter();
  const [sec, setSec] = useState(0);
  const [mic, setMic] = useState(true);
  const [cam, setCam] = useState(true);
  const [notes, setNotes] = useState(false);
  const [text, setText] = useState("Mild sensitivity on lower left molar when drinking cold water.");

  useEffect(() => {
    const t = setInterval(() => setSec((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="relative flex min-h-full flex-1 flex-col bg-[#0b2a40]">
      <Photo id={P.michael} w={1000} className="absolute! inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[#075a92]/50 via-transparent to-[#0b2a40]/80" />
      </Photo>

      <div className="relative flex items-center justify-between px-4 pt-4 md:pt-14">
        <button onClick={() => router.back()} className="grid size-10 place-items-center rounded-full border border-white/40 bg-white/20 text-white backdrop-blur-md" aria-label="Minimize">
          <ChevronDown size={22} />
        </button>
        <div className="text-center text-white">
          <p className="text-[15px] font-bold">Dr. Michael Lee</p>
          <p className="flex items-center justify-center gap-1.5 text-[12px] text-white/85">
            <span className="size-2 rounded-full bg-[#3cf0a5]" /> {fmt(sec)}
          </p>
        </div>
        <button onClick={() => setNotes(!notes)} className="grid size-10 place-items-center rounded-full border border-white/40 bg-white/20 text-white backdrop-blur-md" aria-label="Notes">
          <FileText size={18} />
        </button>
      </div>

      <div className="absolute right-4 top-28 z-10 h-[150px] w-[104px] overflow-hidden rounded-3xl border-2 border-white shadow-xl md:top-32">
        {cam ? <Photo id={P.patient} w={300} className="h-full w-full" /> : <div className="grid h-full place-items-center bg-[#17324a] text-white/70"><VideoOff size={24} /></div>}
      </div>

      {notes && (
        <div className="animate-pop-in relative z-10 mx-4 mt-4 rounded-3xl border border-white/60 bg-white/80 p-4 shadow-xl backdrop-blur-xl">
          <div className="flex items-center justify-between">
            <p className="text-[13px] font-bold text-[#075a92]">Consultation notes</p>
            <button onClick={() => setNotes(false)} aria-label="Close notes">
              <X size={16} className="text-muted" />
            </button>
          </div>
          <textarea value={text} onChange={(e) => setText(e.target.value)} rows={3} className="mt-2 w-full resize-none rounded-2xl bg-white/80 p-3 text-[13px] outline-none" />
        </div>
      )}

      <div className="relative mt-auto flex justify-center gap-4 px-6 pb-12">
        <div className="flex items-center gap-4 rounded-full border border-white/50 bg-white/25 px-5 py-3 backdrop-blur-xl">
          <button onClick={() => setMic(!mic)} className={`grid size-12 place-items-center rounded-full ${mic ? "bg-white/90 text-[#075a92]" : "bg-[#17324a] text-white"}`} aria-label="Mute">
            {mic ? <Mic size={20} /> : <MicOff size={20} />}
          </button>
          <button onClick={() => setCam(!cam)} className={`grid size-12 place-items-center rounded-full ${cam ? "bg-white/90 text-[#075a92]" : "bg-[#17324a] text-white"}`} aria-label="Camera">
            {cam ? <VideoIcon size={20} /> : <VideoOff size={20} />}
          </button>
          <button onClick={() => router.push(to("/appointments"))} className="grid size-14 place-items-center rounded-full bg-[#ff4d63] text-white shadow-lg shadow-[#ff4d63]/40" aria-label="End call">
            <PhoneOff size={22} />
          </button>
        </div>
      </div>
    </div>
  );
}
