"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { X } from "lucide-react";
import { RangeSlider } from "../components/bits";
import { Chip, PrimaryButton } from "../components/ui";
import { useToast } from "../components/Toast";
import { allInterests, goals } from "../lib/data";
import { to } from "../lib/routes";

const lifestyle = [
  { label: "Drinking", opts: ["Never", "Socially", "Often"] },
  { label: "Smoking", opts: ["Never", "Sometimes", "Yes"] },
  { label: "Pets", opts: ["Dog", "Cat", "None"] },
  { label: "Kids", opts: ["Want", "Don't want", "Have"] },
];

function Section({ title, value, children }: { title: string; value?: string; children: React.ReactNode }) {
  return (
    <div className="border-b border-line py-5">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-[14px] font-semibold">{title}</p>
        {value && <p className="text-[13px] font-semibold text-brand">{value}</p>}
      </div>
      {children}
    </div>
  );
}

export default function Preferences() {
  const router = useRouter();
  const toast = useToast();
  const [age, setAge] = useState<[number, number]>([24, 32]);
  const [distance, setDistance] = useState(25);
  const [show, setShow] = useState("Women");
  const [goalSel, setGoalSel] = useState<string[]>(["Serious"]);
  const [life, setLife] = useState<Record<string, string>>({ Drinking: "Socially", Smoking: "Never" });
  const [ints, setInts] = useState(["Travel", "Coffee"]);

  const toggle = (list: string[], set: (v: string[]) => void, v: string) => set(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

  return (
    <div className="flex min-h-full flex-col bg-black/5">
      <div className="mt-3 flex flex-1 flex-col rounded-t-[28px] bg-white">
        <div className="mx-auto mt-2.5 h-1.5 w-10 rounded-full bg-gray-200" />
        <div className="flex items-center justify-between px-5 pt-2">
          <button onClick={() => router.back()} className="grid size-10 place-items-center rounded-full hover:bg-gray-100" aria-label="Close">
            <X size={20} />
          </button>
          <h1 className="text-[16px] font-bold">Match preferences</h1>
          <button
            onClick={() => {
              setAge([18, 40]);
              setDistance(50);
              setGoalSel([]);
              setLife({});
              setInts([]);
            }}
            className="text-[13px] font-semibold text-muted hover:text-ink"
          >
            Reset
          </button>
        </div>

        <div className="px-5 pb-4">
          <Section title="Age range" value={`${age[0]} – ${age[1]}`}>
            <RangeSlider min={18} max={60} value={age} onChange={setAge} />
          </Section>
          <Section title="Maximum distance" value={`${distance} km`}>
            <input type="range" min={1} max={100} value={distance} onChange={(e) => setDistance(+e.target.value)} className="w-full accent-[var(--brand)]" />
          </Section>
          <Section title="Show me">
            <div className="flex gap-2">
              {["Women", "Men", "Everyone"].map((g) => (
                <Chip key={g} active={show === g} onClick={() => setShow(g)}>
                  {g}
                </Chip>
              ))}
            </div>
          </Section>
          <Section title="Looking for">
            <div className="flex flex-wrap gap-2">
              {goals.map((g) => (
                <Chip key={g} active={goalSel.includes(g)} onClick={() => toggle(goalSel, setGoalSel, g)}>
                  {g}
                </Chip>
              ))}
            </div>
          </Section>
          <Section title="Lifestyle">
            <div className="space-y-3">
              {lifestyle.map((l) => (
                <div key={l.label} className="flex items-center gap-3">
                  <span className="w-16 text-[12.5px] text-muted">{l.label}</span>
                  <div className="flex flex-wrap gap-1.5">
                    {l.opts.map((o) => (
                      <button
                        key={o}
                        onClick={() => setLife({ ...life, [l.label]: life[l.label] === o ? "" : o })}
                        className={`rounded-full border px-3 py-1 text-[12px] font-medium transition ${life[l.label] === o ? "border-[#8e7cff] bg-[#f1eeff] text-[#6b58f0]" : "border-line"}`}
                      >
                        {o}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Section>
          <Section title="Shared interests">
            <div className="flex flex-wrap gap-2">
              {allInterests.slice(0, 10).map((i) => (
                <Chip key={i} active={ints.includes(i)} onClick={() => toggle(ints, setInts, i)} className="py-1.5">
                  {i}
                </Chip>
              ))}
            </div>
          </Section>
        </div>

        <div className="sticky bottom-0 mt-auto border-t border-line bg-white/90 px-5 pb-6 pt-3 backdrop-blur">
          <PrimaryButton
            onClick={() => {
              toast("Preferences saved");
              router.push(to("/discover"));
            }}
          >
            Save preferences
          </PrimaryButton>
        </div>
      </div>
    </div>
  );
}
