"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronLeft, Mic, Pause, Phone, Play, Plus, Send, Smile, Sparkles, Video } from "lucide-react";
import Photo from "../components/Photo";
import { ActiveDot } from "../components/bits";
import { useToast } from "../components/Toast";
import { P, datePrompts, personById, type Message, type Person } from "../lib/data";
import { actions, useStore } from "../lib/store";
import { to } from "../lib/routes";

const REACTIONS = ["❤️", "😂", "😮", "👍", "🔥"];
const replies = ["Haha I love that 😄", "Okay you have great taste", "That sounds like a perfect plan!", "Tell me more 👀", "Saturday works for me ☕"];
const suggestions = [datePrompts.Travel[0], datePrompts.Food[0], datePrompts.Playful[0]];

function VoiceNote({ seconds, mine }: { seconds: number; mine: boolean }) {
  const [playing, setPlaying] = useState(false);
  const [t, setT] = useState(0);
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setT((x) => (x >= seconds ? (setPlaying(false), 0) : x + 0.25)), 250);
    return () => clearInterval(id);
  }, [playing, seconds]);
  const bars = [6, 12, 18, 10, 22, 14, 8, 16, 20, 12, 7, 15, 19, 9, 13, 6, 11, 17];
  const progress = t / seconds;
  return (
    <div className="flex items-center gap-2.5">
      <button onClick={(e) => { e.stopPropagation(); setPlaying(!playing); }} className={`grid size-8 shrink-0 place-items-center rounded-full ${mine ? "bg-white/25" : "bg-brand text-white"}`} aria-label={playing ? "Pause" : "Play voice note"}>
        {playing ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" />}
      </button>
      <div className="flex h-6 items-center gap-[3px]">
        {bars.map((h, i) => (
          <span key={i} className={`w-[3px] rounded-full transition-colors ${i / bars.length < progress ? (mine ? "bg-white" : "bg-brand") : mine ? "bg-white/45" : "bg-[#e7d9de]"}`} style={{ height: h }} />
        ))}
      </div>
      <span className="text-[11px] tabular-nums opacity-80">0:{String(Math.ceil(seconds - t)).padStart(2, "0")}</span>
    </div>
  );
}

function Bubble({ m, p, onReact }: { m: Message; p: Person; onReact: (r: string) => void }) {
  const mine = m.from === "me";
  const [picker, setPicker] = useState(false);
  return (
    <div className={`flex items-end gap-2 ${mine ? "justify-end" : ""}`}>
      {!mine && <Photo id={p.photos[0]} w={80} className="size-7 shrink-0 rounded-full" />}
      <div className="relative max-w-[75%]">
        {picker && (
          <div className={`animate-pop-in absolute -top-11 z-10 flex gap-1 rounded-full bg-white px-2 py-1.5 shadow-lg ${mine ? "right-0" : "left-0"}`}>
            {REACTIONS.map((r) => (
              <button
                key={r}
                onClick={() => {
                  onReact(r);
                  setPicker(false);
                }}
                className="text-[18px] transition hover:scale-125"
              >
                {r}
              </button>
            ))}
          </div>
        )}
        <div
          role="button"
          tabIndex={0}
          onDoubleClick={() => onReact("❤️")}
          onClick={() => setPicker(!picker)}
          onKeyDown={(e) => e.key === "Enter" && setPicker(!picker)}
          className="block cursor-pointer text-left"
        >
          {m.photo ? (
            <Photo id={m.photo} w={400} className={`h-44 w-52 rounded-3xl ${mine ? "rounded-br-lg" : "rounded-bl-lg"}`} />
          ) : (
            <div
              className={`px-4 py-2.5 text-[14px] leading-relaxed ${
                mine ? "rounded-3xl rounded-br-lg bg-gradient-to-br from-[#ff5f7e] to-[#ff7f8f] text-white" : "rounded-3xl rounded-bl-lg bg-white text-ink shadow-sm"
              }`}
            >
              {m.voice ? <VoiceNote seconds={m.voice} mine={mine} /> : m.text}
            </div>
          )}
        </div>
        {m.reaction && (
          <span className={`absolute -bottom-3 rounded-full bg-white px-1.5 py-0.5 text-[12px] shadow ${mine ? "left-2" : "right-2"}`}>{m.reaction}</span>
        )}
      </div>
    </div>
  );
}

export default function Chat() {
  const router = useRouter();
  const toast = useToast();
  const [id, setId] = useState("olivia");
  const thread = useStore((s) => s.matches.find((m) => m.personId === id));
  const [text, setText] = useState("");
  const [typing, setTyping] = useState(false);
  const end = useRef<HTMLDivElement>(null);
  const p = personById(id);

  useEffect(() => {
    const h = window.location.hash.slice(1) || "olivia";
    actions.ensureMatch(h);
    actions.markRead(h);
    setId(h);
  }, []);

  // Keep the newest message in view (scroll only the app's own container)
  useEffect(() => {
    const el = end.current;
    const main = el?.closest("main");
    if (el && main) main.scrollTo({ top: main.scrollHeight, behavior: "smooth" });
  }, [thread?.messages.length, typing]);

  const send = (msg: Omit<Message, "id" | "time" | "from">) => {
    actions.send(id, msg);
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      actions.receive(id, replies[Math.floor(Math.random() * replies.length)]);
    }, 1800);
  };

  return (
    <div className="flex min-h-full flex-col bg-[#fbf7f4]">
      <div className="sticky top-0 z-10 flex items-center gap-2 border-b border-line bg-white/90 px-3 py-2.5 backdrop-blur-xl">
        <button onClick={() => router.back()} className="grid size-9 place-items-center rounded-full hover:bg-gray-100" aria-label="Back">
          <ChevronLeft size={22} />
        </button>
        <Link href={`${to("/person")}#${p.id}`} className="flex flex-1 items-center gap-2.5">
          <span className="relative">
            <Photo id={p.photos[0]} w={100} className="size-10 rounded-full" />
            {p.active && <ActiveDot className="absolute bottom-0 right-0" />}
          </span>
          <span>
            <span className="block text-[15px] font-semibold leading-tight">{p.name}</span>
            <span className={`block text-[11.5px] ${p.active ? "text-[#22a861]" : "text-muted"}`}>{typing ? "typing…" : p.active ? "Active now" : "Active 2h ago"}</span>
          </span>
        </Link>
        <button onClick={() => toast(`Calling ${p.name}…`)} className="grid size-9 place-items-center rounded-full text-brand hover:bg-brand-soft" aria-label="Voice call">
          <Phone size={18} />
        </button>
        <button onClick={() => toast(`Video calling ${p.name}…`)} className="grid size-9 place-items-center rounded-full text-brand hover:bg-brand-soft" aria-label="Video call">
          <Video size={19} />
        </button>
      </div>

      <div className="flex-1 space-y-5 px-4 py-5">
        <div className="flex flex-col items-center text-center">
          <Photo id={p.photos[0]} w={200} className="size-16 rounded-full" />
          <p className="mt-2 text-[13px] font-semibold">You matched with {p.name}</p>
          <p className="text-[11.5px] text-muted">Say hi with a prompt — it&apos;s easier than &quot;hey&quot; 😉</p>
        </div>
        {thread?.messages.map((m) => (
          <Bubble key={m.id} m={m} p={p} onReact={(r) => actions.react(id, m.id, r)} />
        ))}
        {typing && (
          <div className="flex items-end gap-2">
            <Photo id={p.photos[0]} w={80} className="size-7 rounded-full" />
            <div className="flex gap-1 rounded-3xl rounded-bl-lg bg-white px-4 py-3.5 shadow-sm">
              {[0, 1, 2].map((i) => (
                <span key={i} className="size-2 animate-bounce rounded-full bg-[#d9c7cd]" style={{ animationDelay: `${i * 0.15}s` }} />
              ))}
            </div>
          </div>
        )}
        <div ref={end} />
      </div>

      <div className="sticky bottom-0 border-t border-line bg-white/95 pb-5 pt-2.5 backdrop-blur-xl">
        <div className="no-scrollbar flex gap-2 overflow-x-auto px-4 pb-2.5">
          <Link href={`${to("/prompts")}#${p.id}`} className="flex shrink-0 items-center gap-1 rounded-full bg-gradient-to-r from-[#ff5f7e] to-[#8e7cff] px-3 py-1.5 text-[12px] font-semibold text-white">
            <Sparkles size={13} /> Date prompts
          </Link>
          {suggestions.map((s) => (
            <button key={s} onClick={() => send({ text: s })} className="shrink-0 rounded-full border border-line bg-white px-3 py-1.5 text-[12px] hover:border-brand/40">
              {s}
            </button>
          ))}
        </div>
        <form
          className="flex items-center gap-2 px-3"
          onSubmit={(e) => {
            e.preventDefault();
            if (!text.trim()) return;
            send({ text: text.trim() });
            setText("");
          }}
        >
          <button type="button" onClick={() => send({ photo: P.coffee })} className="grid size-10 shrink-0 place-items-center rounded-full bg-[#f6f2f0]" aria-label="Share photo">
            <Plus size={20} />
          </button>
          <div className="flex flex-1 items-center rounded-full bg-[#f6f2f0] pl-4 pr-1.5">
            <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Type a message…" className="h-10 flex-1 bg-transparent text-[14px] outline-none placeholder:text-muted" />
            <button type="button" onClick={() => setText(text + "😊")} className="grid size-8 place-items-center text-muted hover:text-ink" aria-label="Emoji">
              <Smile size={19} />
            </button>
          </div>
          {text.trim() ? (
            <button type="submit" className="grid size-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#ff5f7e] to-[#8e7cff] text-white" aria-label="Send">
              <Send size={17} />
            </button>
          ) : (
            <button type="button" onClick={() => send({ voice: 8 })} className="grid size-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#ff5f7e] to-[#8e7cff] text-white" aria-label="Send voice note">
              <Mic size={18} />
            </button>
          )}
        </form>
      </div>
    </div>
  );
}
