"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Calendar, MapPin, MessageCircle, Minus, Plus, Sparkles, Users, Wallet } from "lucide-react";
import Header from "../components/Header";
import Photo from "../components/Photo";
import { Chip, PrimaryButton, SectionTitle } from "../components/ui";
import { useToast } from "../components/Toast";
import { destinations, itinerary } from "../lib/data";
import { to } from "../lib/routes";

const budgets = ["< $1,000", "$1,000 – $2,000", "$2,000+"];
const interestOptions = ["Beach", "Culture", "Food", "Nature", "Nightlife", "Wellness"];

type Phase = "form" | "loading" | "done";

function Bubble({ from, children }: { from: "ai" | "me"; children: React.ReactNode }) {
  return from === "ai" ? (
    <div className="flex items-end gap-2">
      <span className="grid size-7 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand to-[#14b8a6] text-white">
        <Sparkles size={13} />
      </span>
      <div className="max-w-[80%] rounded-2xl rounded-bl-md bg-white px-4 py-3 text-[13.5px] leading-relaxed shadow-sm">{children}</div>
    </div>
  ) : (
    <div className="flex justify-end">
      <div className="max-w-[80%] rounded-2xl rounded-br-md bg-brand px-4 py-3 text-[13.5px] leading-relaxed text-white">{children}</div>
    </div>
  );
}

export default function Planner() {
  const toast = useToast();
  const [dest, setDest] = useState("Bali, Indonesia");
  const [budget, setBudget] = useState(budgets[1]);
  const [people, setPeople] = useState(2);
  const [interests, setInterests] = useState(["Beach", "Culture"]);
  const [phase, setPhase] = useState<Phase>("form");
  const resultRef = useRef<HTMLDivElement>(null);

  const generate = () => {
    setPhase("loading");
    setTimeout(() => setPhase("done"), 1800);
  };

  useEffect(() => {
    // Scroll only the app's own scroll container (scrollIntoView would also scroll a parent page/iframe).
    const el = resultRef.current;
    const main = el?.closest("main");
    if (phase !== "form" && el && main) {
      const top = main.scrollTop + el.getBoundingClientRect().top - main.getBoundingClientRect().top - 16;
      main.scrollTo({ top, behavior: "smooth" });
    }
  }, [phase]);

  return (
    <div className="flex flex-col pb-6">
      <Header
        title="AI Trip Planner"
        subtitle="Powered by Roamly AI"
        back={false}
        right={
          <button onClick={() => toast("Chat history coming soon")} className="grid size-10 place-items-center rounded-full hover:bg-gray-100" aria-label="Chats">
            <MessageCircle size={20} />
          </button>
        }
      />

      <div className="space-y-4 px-5">
        <Bubble from="ai">
          Hi Emma! I&apos;m your AI travel assistant ✈️ Where would you like to go next? Fill in a few details and I&apos;ll craft a day-by-day plan.
        </Bubble>

        {/* form */}
        <div className="space-y-4 rounded-3xl border border-line bg-white p-4 shadow-sm">
          <label className="block">
            <span className="text-[11.5px] font-medium text-muted">Destination</span>
            <span className="mt-1 flex items-center gap-2 rounded-2xl bg-[#f5f6f8] px-3.5 py-3">
              <MapPin size={16} className="text-brand" />
              <input value={dest} onChange={(e) => setDest(e.target.value)} className="flex-1 bg-transparent text-[14px] font-semibold outline-none" />
            </span>
          </label>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <span className="text-[11.5px] font-medium text-muted">Dates</span>
              <button onClick={() => toast("Date picker coming soon")} className="mt-1 flex w-full items-center gap-2 rounded-2xl bg-[#f5f6f8] px-3.5 py-3 text-left text-[13px] font-semibold">
                <Calendar size={15} className="text-brand" /> May 20 – 27
              </button>
            </div>
            <div>
              <span className="text-[11.5px] font-medium text-muted">Travelers</span>
              <div className="mt-1 flex items-center justify-between rounded-2xl bg-[#f5f6f8] px-2 py-2">
                <button onClick={() => setPeople((p) => Math.max(1, p - 1))} className="grid size-7 place-items-center rounded-full bg-white shadow-sm" aria-label="Fewer">
                  <Minus size={14} />
                </button>
                <span className="flex items-center gap-1 text-[13px] font-semibold">
                  <Users size={14} className="text-brand" /> {people}
                </span>
                <button onClick={() => setPeople((p) => Math.min(12, p + 1))} className="grid size-7 place-items-center rounded-full bg-white shadow-sm" aria-label="More">
                  <Plus size={14} />
                </button>
              </div>
            </div>
          </div>
          <div>
            <span className="flex items-center gap-1 text-[11.5px] font-medium text-muted">
              <Wallet size={12} /> Budget
            </span>
            <div className="mt-1.5 flex flex-wrap gap-2">
              {budgets.map((b) => (
                <Chip key={b} active={budget === b} onClick={() => setBudget(b)} className="py-1.5">
                  {b}
                </Chip>
              ))}
            </div>
          </div>
          <div>
            <span className="text-[11.5px] font-medium text-muted">Interests</span>
            <div className="mt-1.5 flex flex-wrap gap-2">
              {interestOptions.map((i) => (
                <Chip
                  key={i}
                  active={interests.includes(i)}
                  onClick={() => setInterests((l) => (l.includes(i) ? l.filter((x) => x !== i) : [...l, i]))}
                  className="py-1.5"
                >
                  {i}
                </Chip>
              ))}
            </div>
          </div>
          <PrimaryButton onClick={generate}>
            <Sparkles size={17} /> {phase === "done" ? "Regenerate" : "Generate My Trip"}
          </PrimaryButton>
        </div>

        {/* result */}
        <div ref={resultRef} className="scroll-mt-4 space-y-4">
          {phase !== "form" && (
            <Bubble from="me">
              Plan 7 days in {dest} for {people} {people > 1 ? "people" : "person"}, {budget}, into {interests.join(", ").toLowerCase() || "everything"}.
            </Bubble>
          )}
          {phase === "loading" && (
            <Bubble from="ai">
              <span className="flex items-center gap-2 text-muted">
                Crafting your itinerary
                <span className="flex gap-1">
                  {[0, 1, 2].map((i) => (
                    <span key={i} className="size-1.5 animate-bounce rounded-full bg-brand" style={{ animationDelay: `${i * 0.15}s` }} />
                  ))}
                </span>
              </span>
            </Bubble>
          )}
          {phase === "done" && (
            <div className="animate-pop-in space-y-3">
              <Bubble from="ai">
                Here&apos;s your trip! 🌴 7 days, 18 activities, about <b>$1,800</b> per person. Swipe through the highlights:
              </Bubble>
              <div className="no-scrollbar -mx-5 flex gap-3 overflow-x-auto px-5 pb-1">
                {itinerary.map((d) => (
                  <Link key={d.day} href={to("/itinerary")} className="w-[200px] shrink-0 overflow-hidden rounded-2xl border border-line bg-white shadow-sm">
                    <Photo id={d.activities[0].image} w={400} className="h-[110px]">
                      <span className="absolute left-2 top-2 rounded-full bg-white/90 px-2 py-0.5 text-[10.5px] font-bold text-brand">Day {d.day}</span>
                    </Photo>
                    <div className="p-3">
                      <p className="text-[13.5px] font-bold">{d.title}</p>
                      <p className="mt-0.5 line-clamp-2 text-[11.5px] text-muted">{d.activities.map((a) => a.title).join(" · ")}</p>
                    </div>
                  </Link>
                ))}
              </div>
              <Link href={to("/itinerary")} className="flex items-center justify-center gap-1.5 rounded-full border border-brand py-3 text-[14px] font-semibold text-brand hover:bg-brand-soft">
                View full itinerary <ArrowRight size={16} />
              </Link>
            </div>
          )}
        </div>

        <div className="pt-2">
          <SectionTitle title="Popular trips generated by AI" />
        </div>
      </div>
      <div className="no-scrollbar mt-3 flex gap-3 overflow-x-auto px-5">
        {destinations.slice(1, 6).map((d) => (
          <Link key={d.id} href={`${to("/trip")}#${d.id}`} className="w-[130px] shrink-0">
            <Photo id={d.image} w={300} className="h-[150px] rounded-2xl">
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <p className="absolute inset-x-2.5 bottom-2.5 text-[12.5px] font-bold leading-tight text-white">
                {d.days} days in {d.name}
              </p>
            </Photo>
          </Link>
        ))}
      </div>
    </div>
  );
}
