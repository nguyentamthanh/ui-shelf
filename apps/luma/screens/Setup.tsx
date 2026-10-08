"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, ChevronLeft, ImagePlus, MapPin, X } from "lucide-react";
import Photo from "../components/Photo";
import { Chip, PrimaryButton } from "../components/ui";
import { P, allInterests, goals, personalityPrompts, type Goal } from "../lib/data";
import { to } from "../lib/routes";

const STEPS = 4;
const pool = [P.me, P.me2, P.hike, P.coffee, P.friends, P.beach];
const goalInfo: Record<Goal, string> = {
  Serious: "Looking for a long-term relationship",
  Casual: "Open to something casual",
  Friendship: "New friends first",
  Unsure: "Figuring it out",
};

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-[12px] font-semibold text-muted">{label}</span>
      <div className="mt-1.5">{children}</div>
    </label>
  );
}

const input = "w-full rounded-2xl border border-line bg-white px-4 py-3.5 text-[14px] outline-none focus:border-brand focus:ring-4 focus:ring-brand/10";

export default function Setup() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [photos, setPhotos] = useState<string[]>([P.me, P.me2]);
  const [name, setName] = useState("Daniel");
  const [birthday, setBirthday] = useState("1997-06-14");
  const [gender, setGender] = useState("Man");
  const [goal, setGoal] = useState<Goal>("Serious");
  const [interests, setInterests] = useState(["Travel", "Coffee", "Hiking"]);
  const [prompt, setPrompt] = useState(personalityPrompts[0]);
  const [answer, setAnswer] = useState("");

  const titles = ["Add your photos", "Tell us about you", "What are you into?", "Answer a prompt"];
  const subs = ["Add at least 2 photos to continue", "This helps us find better matches", "Pick up to 6 interests", "Prompts spark better conversations"];

  return (
    <div className="flex min-h-full flex-col px-6 pb-8">
      <div className="flex h-14 items-center gap-3">
        <button onClick={() => (step > 1 ? setStep(step - 1) : router.back())} className="-ml-2 grid size-10 place-items-center rounded-full hover:bg-black/5" aria-label="Back">
          <ChevronLeft size={24} />
        </button>
        <div className="flex flex-1 gap-1.5">
          {Array.from({ length: STEPS }, (_, i) => (
            <span key={i} className={`h-1.5 flex-1 rounded-full transition ${i < step ? "bg-gradient-to-r from-[#ff5f7e] to-[#8e7cff]" : "bg-[#f1e6ea]"}`} />
          ))}
        </div>
        <span className="text-[12px] font-semibold text-muted">
          {step}/{STEPS}
        </span>
      </div>

      <div key={step} className="animate-page">
        <h1 className="mt-3 font-serif text-[27px] font-semibold leading-tight">{titles[step - 1]}</h1>
        <p className="mt-1 text-[13.5px] text-muted">{subs[step - 1]}</p>

        {step === 1 && (
          <div className="mt-6 grid grid-cols-3 gap-2.5">
            {Array.from({ length: 6 }, (_, i) => {
              const p = photos[i];
              return p ? (
                <Photo key={p} id={p} w={300} className="aspect-[3/4] rounded-2xl">
                  {i === 0 && <span className="absolute bottom-2 left-2 rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-bold text-brand">Main</span>}
                  <button onClick={() => setPhotos(photos.filter((x) => x !== p))} className="absolute right-1.5 top-1.5 grid size-6 place-items-center rounded-full bg-black/50 text-white" aria-label="Remove photo">
                    <X size={13} />
                  </button>
                </Photo>
              ) : (
                <button
                  key={i}
                  onClick={() => setPhotos([...photos, pool.find((x) => !photos.includes(x))!])}
                  className="flex aspect-[3/4] flex-col items-center justify-center gap-1 rounded-2xl border-2 border-dashed border-brand/30 bg-brand-soft text-brand"
                  aria-label="Add photo"
                >
                  <ImagePlus size={22} />
                </button>
              );
            })}
          </div>
        )}

        {step === 2 && (
          <div className="mt-6 space-y-4">
            <Field label="First name">
              <input value={name} onChange={(e) => setName(e.target.value)} className={input} />
            </Field>
            <Field label="Birthday">
              <input type="date" value={birthday} onChange={(e) => setBirthday(e.target.value)} className={input} />
            </Field>
            <Field label="Gender identity">
              <div className="flex flex-wrap gap-2">
                {["Woman", "Man", "Non-binary", "Other"].map((g) => (
                  <Chip key={g} active={gender === g} onClick={() => setGender(g)}>
                    {g}
                  </Chip>
                ))}
              </div>
            </Field>
            <Field label="Location">
              <div className={`${input} flex items-center gap-2`}>
                <MapPin size={16} className="text-brand" /> San Francisco, CA
              </div>
            </Field>
            <Field label="Dating intention">
              <div className="space-y-2">
                {goals.map((g) => (
                  <button
                    key={g}
                    onClick={() => setGoal(g)}
                    className={`flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-left transition ${goal === g ? "border-brand bg-brand-soft" : "border-line bg-white"}`}
                  >
                    <span>
                      <span className="block text-[14px] font-semibold">{g}</span>
                      <span className="block text-[12px] text-muted">{goalInfo[g]}</span>
                    </span>
                    <span className={`grid size-5 place-items-center rounded-full border-2 ${goal === g ? "border-brand bg-brand text-white" : "border-gray-300"}`}>
                      {goal === g && <Check size={11} strokeWidth={3.5} />}
                    </span>
                  </button>
                ))}
              </div>
            </Field>
          </div>
        )}

        {step === 3 && (
          <div className="mt-6 flex flex-wrap gap-2">
            {allInterests.map((i) => {
              const on = interests.includes(i);
              return (
                <Chip
                  key={i}
                  active={on}
                  onClick={() => setInterests(on ? interests.filter((x) => x !== i) : interests.length < 6 ? [...interests, i] : interests)}
                >
                  {on && <Check size={13} strokeWidth={3} />}
                  {i}
                </Chip>
              );
            })}
            <p className="mt-2 w-full text-[12px] text-muted">{interests.length}/6 selected</p>
          </div>
        )}

        {step === 4 && (
          <div className="mt-6">
            <div className="no-scrollbar -mx-6 flex gap-2 overflow-x-auto px-6 pb-1">
              {personalityPrompts.map((p) => (
                <Chip key={p} active={prompt === p} onClick={() => setPrompt(p)} className="py-1.5">
                  {p}
                </Chip>
              ))}
            </div>
            <div className="mt-4 rounded-3xl bg-gradient-to-br from-[#fff0f3] to-[#f1eeff] p-5">
              <p className="font-serif text-[19px] font-semibold">{prompt}</p>
              <textarea
                value={answer}
                onChange={(e) => setAnswer(e.target.value.slice(0, 150))}
                rows={4}
                placeholder="Write something that sounds like you…"
                className="mt-3 w-full resize-none rounded-2xl bg-white/80 p-3.5 text-[14px] outline-none focus:ring-2 focus:ring-brand/30"
              />
              <p className="mt-1 text-right text-[11px] text-muted">{answer.length}/150</p>
            </div>
          </div>
        )}
      </div>

      <div className="mt-auto pt-8">
        <PrimaryButton onClick={() => (step < STEPS ? setStep(step + 1) : router.push(to("/preferences")))}>
          {step < STEPS ? "Next" : "Complete profile"}
        </PrimaryButton>
      </div>
    </div>
  );
}
