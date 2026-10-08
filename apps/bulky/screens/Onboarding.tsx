"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, ChevronLeft, Droplet, Dumbbell, Flame, Mars, Scale, Target, Venus, Wheat } from "lucide-react";
import { ProgressRing } from "../components/bits";
import { PrimaryButton } from "../components/ui";
import { activityLevels, computePlan, goalTypes } from "../lib/data";
import { actions } from "../lib/store";
import { to } from "../lib/routes";

const STEPS = 7; // questions; the result screen is step 8
const experience = [
  { label: "Beginner", desc: "New to the gym" },
  { label: "Intermediate", desc: "1–3 years of lifting" },
  { label: "Advanced", desc: "3+ years, know your lifts" },
];

function Option({ active, onClick, title, desc }: { active: boolean; onClick: () => void; title: string; desc?: string }) {
  return (
    <button
      onClick={onClick}
      className={`flex w-full items-center justify-between rounded-2xl border px-4 py-4 text-left transition ${active ? "border-brand bg-brand-soft" : "border-line bg-white hover:border-brand/40"}`}
    >
      <span>
        <span className="block text-[15px] font-semibold">{title}</span>
        {desc && <span className="block text-[12.5px] text-muted">{desc}</span>}
      </span>
      <span className={`grid size-6 place-items-center rounded-full border-2 ${active ? "border-brand bg-brand text-white" : "border-[#cfcfcf]"}`}>{active && <Check size={13} strokeWidth={3.5} />}</span>
    </button>
  );
}

function Big({ value, unit, onMinus, onPlus, min, max, onChange }: { value: number; unit: string; onMinus: () => void; onPlus: () => void; min: number; max: number; onChange: (n: number) => void }) {
  return (
    <div className="mt-8 text-center">
      <div className="flex items-center justify-center gap-6">
        <button onClick={onMinus} className="grid size-12 place-items-center rounded-full border border-line bg-white text-[22px] hover:border-brand/50" aria-label="Decrease">
          −
        </button>
        <p className="min-w-[140px] text-[64px] font-extrabold leading-none tracking-tight">
          {value}
          <span className="ml-1 text-[18px] font-semibold text-muted">{unit}</span>
        </p>
        <button onClick={onPlus} className="grid size-12 place-items-center rounded-full border border-line bg-white text-[22px] hover:border-brand/50" aria-label="Increase">
          +
        </button>
      </div>
      <input type="range" min={min} max={max} value={value} onChange={(e) => onChange(+e.target.value)} className="mt-8 w-full accent-[var(--brand)]" />
      <div className="flex justify-between text-[11px] text-muted">
        <span>
          {min} {unit}
        </span>
        <span>
          {max} {unit}
        </span>
      </div>
    </div>
  );
}

export default function Onboarding() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [gender, setGender] = useState<"Male" | "Female">("Male");
  const [height, setHeight] = useState(178);
  const [weight, setWeight] = useState(61);
  const [goal, setGoal] = useState(70);
  const [activity, setActivity] = useState(activityLevels[1].label);
  const [exp, setExp] = useState(experience[0].label);
  const [goalType, setGoalType] = useState(goalTypes[0].label);

  const plan = computePlan({ gender, height, weight, goal, activity: activityLevels.find((a) => a.label === activity)!.mult, experience: exp, goalType });
  const surplus = goalTypes.find((g) => g.label === goalType)!.surplus;
  const toGain = Math.max(0, goal - weight);
  const weeks = Math.max(1, Math.round(toGain / (surplus >= 500 ? 0.5 : surplus >= 300 ? 0.35 : 0.2)));
  const ftIn = `${Math.floor(height / 2.54 / 12)}′${Math.round((height / 2.54) % 12)}″`;
  const result = step > STEPS;

  const titles = ["What's your gender?", "How tall are you?", "What's your weight?", "What's your goal weight?", "How active are you?", "Gym experience?", "What's your goal?"];
  const next = () => {
    if (result) {
      actions.setPlan(plan);
      router.push(to("/paywall"));
    } else setStep(step + 1);
  };

  return (
    <div className="flex min-h-full flex-col px-6 pb-8">
      <div className="flex h-14 items-center gap-3">
        <button onClick={() => (step > 1 ? setStep(step - 1) : router.back())} className="-ml-2 grid size-10 place-items-center rounded-full hover:bg-black/5" aria-label="Back">
          <ChevronLeft size={24} />
        </button>
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#f0f0f0]">
          <div className="h-full rounded-full bg-[#111] transition-all duration-500" style={{ width: `${(Math.min(step, STEPS + 1) / (STEPS + 1)) * 100}%` }} />
        </div>
        <span className="w-10 text-right text-[12px] font-semibold text-muted">
          {Math.min(step, STEPS + 1)}/{STEPS + 1}
        </span>
      </div>

      <div key={step} className="animate-page flex flex-1 flex-col">
        {!result && <h1 className="mt-4 text-[28px] font-extrabold leading-tight tracking-tight">{titles[step - 1]}</h1>}

        {step === 1 && (
          <div className="mt-8 grid grid-cols-2 gap-3">
            {(["Male", "Female"] as const).map((g) => (
              <button key={g} onClick={() => setGender(g)} className={`flex flex-col items-center gap-3 rounded-3xl border py-10 transition ${gender === g ? "border-brand bg-brand-soft" : "border-line bg-white"}`}>
                {g === "Male" ? <Mars size={44} strokeWidth={1.6} /> : <Venus size={44} strokeWidth={1.6} />}
                <span className="text-[15px] font-semibold">{g}</span>
              </button>
            ))}
          </div>
        )}
        {step === 2 && (
          <>
            <Big value={height} unit="cm" min={140} max={210} onChange={setHeight} onMinus={() => setHeight((h) => Math.max(140, h - 1))} onPlus={() => setHeight((h) => Math.min(210, h + 1))} />
            <p className="mt-2 text-center text-[13px] text-muted">{ftIn}</p>
          </>
        )}
        {step === 3 && (
          <>
            <Big value={weight} unit="kg" min={35} max={120} onChange={setWeight} onMinus={() => setWeight((w) => Math.max(35, w - 1))} onPlus={() => setWeight((w) => Math.min(120, w + 1))} />
            <p className="mt-2 text-center text-[13px] text-muted">{Math.round(weight * 2.205)} lb</p>
          </>
        )}
        {step === 4 && (
          <>
            <Big value={goal} unit="kg" min={40} max={130} onChange={setGoal} onMinus={() => setGoal((w) => Math.max(40, w - 1))} onPlus={() => setGoal((w) => Math.min(130, w + 1))} />
            <p className="mt-2 text-center text-[13.5px] font-semibold text-[#ea7a2f]">{toGain > 0 ? `+${toGain} kg to gain` : "Pick a goal above your current weight"}</p>
          </>
        )}
        {step === 5 && (
          <div className="mt-6 space-y-3">
            {activityLevels.map((a) => (
              <Option key={a.label} active={activity === a.label} onClick={() => setActivity(a.label)} title={a.label} desc={a.desc} />
            ))}
          </div>
        )}
        {step === 6 && (
          <div className="mt-6 space-y-3">
            {experience.map((e) => (
              <Option key={e.label} active={exp === e.label} onClick={() => setExp(e.label)} title={e.label} desc={e.desc} />
            ))}
          </div>
        )}
        {step === 7 && (
          <div className="mt-6 space-y-3">
            {goalTypes.map((g) => (
              <Option key={g.label} active={goalType === g.label} onClick={() => setGoalType(g.label)} title={g.label} desc={g.desc} />
            ))}
          </div>
        )}

        {result && (
          <div className="flex flex-1 flex-col items-center text-center">
            <p className="mt-4 text-[13px] font-semibold uppercase tracking-wider text-[#ea7a2f]">Your plan is ready</p>
            <h1 className="mt-1 text-[26px] font-extrabold tracking-tight">Daily calorie target</h1>
            <div className="mt-6">
              <ProgressRing value={plan.kcal} max={plan.kcal} size={210} stroke={16}>
                <Flame size={22} className="text-[#ea7a2f]" fill="currentColor" />
                <span className="text-[44px] font-extrabold leading-none">{plan.kcal.toLocaleString()}</span>
                <span className="text-[12px] text-muted">kcal / day</span>
              </ProgressRing>
            </div>
            <div className="mt-6 w-full space-y-2.5">
              {[
                { icon: Dumbbell, v: `${plan.protein} g`, l: "Protein" },
                { icon: Wheat, v: `${Math.round((plan.kcal * 0.5) / 4)} g`, l: "Carbs" },
                { icon: Droplet, v: `${Math.round((plan.kcal * 0.25) / 9)} g`, l: "Fat" },
              ].map(({ icon: Icon, v, l }) => (
                <div key={l} className="flex items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3.5">
                  <span className="grid size-9 place-items-center rounded-xl bg-[#f4f4f4]">
                    <Icon size={17} />
                  </span>
                  <span className="flex-1 text-left text-[15px] font-semibold">{l}</span>
                  <span className="text-[16px] font-extrabold">{v}</span>
                </div>
              ))}
            </div>
            <p className="mt-3 flex items-center justify-center gap-4 text-[12px] text-muted">
              <span className="flex items-center gap-1">
                <Scale size={13} /> +{toGain} kg to gain
              </span>
              <span className="flex items-center gap-1">
                <Target size={13} /> ~{weeks} weeks
              </span>
            </p>
            <p className="mt-5 rounded-2xl bg-brand-soft p-3.5 text-left text-[12.5px] leading-snug text-muted">
              That&apos;s about {surplus} kcal above your maintenance — enough to gain steadily without piling on fat.
            </p>
          </div>
        )}
      </div>

      <div className="pt-6">
        <PrimaryButton onClick={next} disabled={step === 4 && toGain === 0}>
          {result ? "Start My Plan" : "Next"}
        </PrimaryButton>
      </div>
    </div>
  );
}
