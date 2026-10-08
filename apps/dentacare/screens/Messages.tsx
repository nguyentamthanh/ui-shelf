"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { CalendarDays, ChevronLeft, Paperclip, Search, Send, Video } from "lucide-react";
import Header from "../components/Header";
import Photo from "../components/Photo";
import { Card } from "../components/ui";
import { useToast } from "../components/Toast";
import { dentistById } from "../lib/data";
import { actions, useStore } from "../lib/store";
import { to } from "../lib/routes";

const replies = ["Of course! I'll note that for your visit.", "Great, thanks for letting me know 😊", "Please send a photo if it gets worse.", "See you soon!"];

export default function Messages() {
  const toast = useToast();
  const threads = useStore((s) => s.threads);
  const [open, setOpen] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const [text, setText] = useState("");
  const [typing, setTyping] = useState(false);
  const end = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) {
      actions.ensureThread(id);
      actions.markRead(id);
      setOpen(id);
    }
  }, []);

  const thread = threads.find((t) => t.dentistId === open);

  useEffect(() => {
    const el = end.current;
    const main = el?.closest("main");
    if (el && main && open) main.scrollTo({ top: main.scrollHeight, behavior: "smooth" });
  }, [thread?.messages.length, typing, open]);

  const send = (t: string) => {
    if (!open || !t.trim()) return;
    actions.send(open, t.trim());
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      actions.receive(open, replies[Math.floor(Math.random() * replies.length)]);
    }, 1700);
  };

  if (open && thread) {
    const d = dentistById(open);
    return (
      <div className="flex min-h-full flex-col">
        <div className="sticky top-0 z-10 flex items-center gap-2 border-b border-white bg-white/75 px-3 py-2.5 backdrop-blur-xl">
          <button onClick={() => setOpen(null)} className="grid size-9 place-items-center rounded-full hover:bg-white" aria-label="Back">
            <ChevronLeft size={22} />
          </button>
          <Photo id={d.photo} w={100} className="size-10 rounded-full" />
          <div className="flex-1">
            <p className="text-[14.5px] font-bold leading-tight">{d.name}</p>
            <p className="text-[11.5px] text-[#16915f]">{typing ? "typing…" : "Online"}</p>
          </div>
          <Link href={to("/video")} className="grid size-9 place-items-center rounded-full text-[#1aa7d9] hover:bg-white" aria-label="Video call">
            <Video size={19} />
          </Link>
        </div>

        <div className="flex-1 space-y-3 px-4 py-4">
          {thread.messages.length === 0 && <p className="py-10 text-center text-[13px] text-muted">Say hello to {d.name.split(" ")[1]} 👋</p>}
          {thread.messages.map((m) =>
            m.appt ? (
              <div key={m.id} className="max-w-[80%]">
                <Card className="p-3.5">
                  <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#1aa7d9]">
                    <CalendarDays size={13} /> Appointment
                  </p>
                  <p className="mt-1 text-[14px] font-bold">Dental Checkup</p>
                  <p className="text-[12px] text-muted">Mon, Oct 12 · 10:30 AM</p>
                  <Link href={to("/appointments")} className="mt-2 inline-block rounded-full bg-gradient-to-r from-[#24d4df] to-[#3ba5ff] px-3.5 py-1.5 text-[12px] font-semibold text-white">
                    View details
                  </Link>
                </Card>
              </div>
            ) : (
              <div key={m.id} className={`flex ${m.from === "me" ? "justify-end" : ""}`}>
                <div className={`max-w-[78%] px-4 py-2.5 text-[13.5px] leading-relaxed ${m.from === "me" ? "rounded-3xl rounded-br-lg bg-gradient-to-br from-[#24d4df] to-[#3ba5ff] text-white shadow-md shadow-[#24d4df]/25" : "rounded-3xl rounded-bl-lg border border-white bg-white/80 shadow-sm backdrop-blur"}`}>{m.text}</div>
              </div>
            )
          )}
          {typing && (
            <div className="flex">
              <div className="flex gap-1 rounded-3xl rounded-bl-lg border border-white bg-white/80 px-4 py-3.5">
                {[0, 1, 2].map((i) => (
                  <span key={i} className="size-2 animate-bounce rounded-full bg-[#9fd6ee]" style={{ animationDelay: `${i * 0.15}s` }} />
                ))}
              </div>
            </div>
          )}
          <div ref={end} />
        </div>

        <form
          className="sticky bottom-0 flex items-center gap-2 border-t border-white bg-white/80 px-3 pb-5 pt-2.5 backdrop-blur-xl"
          onSubmit={(e) => {
            e.preventDefault();
            send(text);
            setText("");
          }}
        >
          <button type="button" onClick={() => toast("Attach a photo or X-ray")} className="grid size-10 shrink-0 place-items-center rounded-full bg-[#eaf6ff] text-[#1aa7d9]" aria-label="Attach">
            <Paperclip size={18} />
          </button>
          <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Type a message…" className="h-10 flex-1 rounded-full border border-white bg-white/80 px-4 text-[14px] outline-none placeholder:text-[#9fb3c3] focus:border-[#24d4df]" />
          <button type="submit" className="grid size-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#24d4df] to-[#3ba5ff] text-white shadow-md shadow-[#24d4df]/30" aria-label="Send">
            <Send size={17} />
          </button>
        </form>
      </div>
    );
  }

  const list = threads.filter((t) => dentistById(t.dentistId).name.toLowerCase().includes(q.trim().toLowerCase()));
  return (
    <div className="pb-4">
      <Header title="Messages" back={false} />
      <div className="px-5">
        <label className="flex items-center gap-2.5 rounded-full border border-white bg-white/75 px-4 py-3 shadow-sm backdrop-blur focus-within:border-[#24d4df]">
          <Search size={17} className="text-muted" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search conversations" className="flex-1 bg-transparent text-[14px] outline-none placeholder:text-[#9fb3c3]" />
        </label>
        <div className="mt-4 space-y-2.5">
          {list.map((t) => {
            const d = dentistById(t.dentistId);
            return (
              <button
                key={t.dentistId}
                onClick={() => {
                  actions.markRead(t.dentistId);
                  setOpen(t.dentistId);
                }}
                className="flex w-full items-center gap-3 rounded-3xl border border-white bg-white/70 p-3 text-left shadow-sm backdrop-blur transition hover:bg-white"
              >
                <Photo id={d.photo} w={150} className="size-13 size-[52px] shrink-0 rounded-full" />
                <div className="min-w-0 flex-1">
                  <p className="text-[14.5px] font-bold">{d.name}</p>
                  <p className={`truncate text-[12.5px] ${t.unread ? "font-semibold text-ink" : "text-muted"}`}>{t.last}</p>
                </div>
                <div className="flex flex-col items-end gap-1.5">
                  <span className="text-[11px] text-muted">{t.time}</span>
                  {t.unread > 0 && <span className="grid size-5 place-items-center rounded-full bg-[#24d4df] text-[10.5px] font-bold text-white">{t.unread}</span>}
                </div>
              </button>
            );
          })}
          {list.length === 0 && <p className="py-10 text-center text-[13px] text-muted">No conversations found.</p>}
        </div>
      </div>
    </div>
  );
}
