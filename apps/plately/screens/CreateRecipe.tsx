"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, ChevronLeft, ImagePlus, Minus, Plus, Trash2, X } from "lucide-react";
import { Modal } from "../components/Overlay";
import Photo from "../components/Photo";
import { Chip, PrimaryButton } from "../components/ui";
import { P, categories } from "../lib/data";
import { to } from "../lib/routes";

const STEPS = 3;
const pool = [P.creamyPasta, P.penne, P.salad, P.berryCake, P.frenchToast, P.grainBowl, P.burger, P.fusilli];
const cuisineOpts = ["Italian", "Asian", "Mexican", "Mediterranean", "American", "French"];

function Stepper({ label, value, set, unit, step = 1 }: { label: string; value: number; set: (n: number) => void; unit: string; step?: number }) {
  return (
    <div className="flex-1 rounded-2xl border border-line bg-white p-3">
      <p className="text-[11.5px] font-medium text-muted">{label}</p>
      <div className="mt-1.5 flex items-center justify-between">
        <button onClick={() => set(Math.max(step, value - step))} className="grid size-7 place-items-center rounded-full bg-[#f6f2ee]" aria-label={`Less ${label}`}>
          <Minus size={13} />
        </button>
        <span className="text-[14px] font-bold">
          {value} <span className="text-[11px] font-medium text-muted">{unit}</span>
        </span>
        <button onClick={() => set(value + step)} className="grid size-7 place-items-center rounded-full bg-[#f6f2ee]" aria-label={`More ${label}`}>
          <Plus size={13} />
        </button>
      </div>
    </div>
  );
}

export default function CreateRecipe() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [photos, setPhotos] = useState<string[]>([P.creamyPasta]);
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [ings, setIngs] = useState([
    { amount: "2 cups", item: "All-purpose flour" },
    { amount: "1 tsp", item: "Baking powder" },
    { amount: "2", item: "Eggs" },
  ]);
  const [steps, setSteps] = useState(["Preheat the oven to 180°C.", ""]);
  const [category, setCategory] = useState("Dinner");
  const [cuisine, setCuisine] = useState("Italian");
  const [time, setTime] = useState(30);
  const [servings, setServings] = useState(4);
  const [published, setPublished] = useState(false);

  const titles = ["Photos & details", "Ingredients & steps", "Category & timing"];

  return (
    <div className="flex min-h-full flex-col px-5 pb-6">
      <div className="flex h-14 items-center gap-3">
        <button
          onClick={() => (step > 1 ? setStep(step - 1) : router.back())}
          className="-ml-2 grid size-10 place-items-center rounded-full hover:bg-black/5"
          aria-label="Back"
        >
          <ChevronLeft size={24} />
        </button>
        <div className="flex-1">
          <p className="text-[11px] font-semibold text-muted">
            Step {step} of {STEPS} · {titles[step - 1]}
          </p>
          <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-[#f1e9e2]">
            <div className="h-full rounded-full bg-gradient-to-r from-[#ff6b4a] to-[#ffa63d] transition-all duration-500" style={{ width: `${(step / STEPS) * 100}%` }} />
          </div>
        </div>
      </div>

      {step === 1 && (
        <div key="s1" className="animate-page">
          <h1 className="mt-2 font-serif text-[24px] font-bold">Share your recipe</h1>
          <p className="mt-1 text-[13px] text-muted">Great photos get 3× more saves</p>
          <div className="mt-4 grid grid-cols-3 gap-2">
            {photos.map((p) => (
              <Photo key={p} id={p} w={250} className="aspect-square rounded-2xl">
                <button onClick={() => setPhotos(photos.filter((x) => x !== p))} className="absolute right-1.5 top-1.5 grid size-6 place-items-center rounded-full bg-black/50 text-white" aria-label="Remove photo">
                  <X size={13} />
                </button>
              </Photo>
            ))}
            {photos.length < pool.length && (
              <button
                onClick={() => setPhotos([...photos, pool.find((p) => !photos.includes(p))!])}
                className="flex aspect-square flex-col items-center justify-center gap-1 rounded-2xl border-2 border-dashed border-brand/40 bg-brand-soft text-[11.5px] font-semibold text-brand"
              >
                <ImagePlus size={22} /> Add photo
              </button>
            )}
          </div>
          <label className="mt-5 block">
            <span className="text-[12.5px] font-semibold text-muted">Recipe title</span>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Nonna's Sunday Lasagna"
              className="mt-1.5 w-full rounded-2xl border border-line bg-white px-4 py-3.5 text-[14px] outline-none focus:border-brand"
            />
          </label>
          <label className="mt-4 block">
            <span className="text-[12.5px] font-semibold text-muted">Description</span>
            <textarea
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              rows={3}
              placeholder="What makes this dish special?"
              className="mt-1.5 w-full resize-none rounded-2xl border border-line bg-white px-4 py-3.5 text-[14px] outline-none focus:border-brand"
            />
          </label>
        </div>
      )}

      {step === 2 && (
        <div key="s2" className="animate-page">
          <h1 className="mt-2 font-serif text-[24px] font-bold">Ingredients</h1>
          <div className="mt-3 space-y-2">
            {ings.map((ing, i) => (
              <div key={i} className="flex items-center gap-2">
                <input
                  value={ing.amount}
                  onChange={(e) => setIngs(ings.map((x, n) => (n === i ? { ...x, amount: e.target.value } : x)))}
                  placeholder="Qty"
                  className="w-20 rounded-xl border border-line bg-white px-3 py-2.5 text-[13px] outline-none focus:border-brand"
                />
                <input
                  value={ing.item}
                  onChange={(e) => setIngs(ings.map((x, n) => (n === i ? { ...x, item: e.target.value } : x)))}
                  placeholder="Ingredient"
                  className="flex-1 rounded-xl border border-line bg-white px-3 py-2.5 text-[13px] outline-none focus:border-brand"
                />
                <button onClick={() => setIngs(ings.filter((_, n) => n !== i))} className="text-muted hover:text-rose-500" aria-label="Remove ingredient">
                  <X size={17} />
                </button>
              </div>
            ))}
          </div>
          <button onClick={() => setIngs([...ings, { amount: "", item: "" }])} className="mt-2 flex items-center gap-1 text-[13px] font-semibold text-brand">
            <Plus size={15} /> Add ingredient
          </button>

          <h2 className="mt-6 font-serif text-[20px] font-bold">Steps</h2>
          <div className="mt-3 space-y-3">
            {steps.map((s, i) => (
              <div key={i} className="flex gap-2.5">
                <span className="mt-2 grid size-6 shrink-0 place-items-center rounded-full bg-brand text-[11.5px] font-bold text-white">{i + 1}</span>
                <textarea
                  value={s}
                  onChange={(e) => setSteps(steps.map((x, n) => (n === i ? e.target.value : x)))}
                  rows={2}
                  placeholder="Describe this step…"
                  className="flex-1 resize-none rounded-xl border border-line bg-white px-3 py-2.5 text-[13px] outline-none focus:border-brand"
                />
                <button onClick={() => setSteps(steps.filter((_, n) => n !== i))} className="mt-2 self-start text-muted hover:text-rose-500" aria-label="Remove step">
                  <Trash2 size={15} />
                </button>
              </div>
            ))}
          </div>
          <button onClick={() => setSteps([...steps, ""])} className="mt-2 flex items-center gap-1 text-[13px] font-semibold text-brand">
            <Plus size={15} /> Add step
          </button>
        </div>
      )}

      {step === 3 && (
        <div key="s3" className="animate-page">
          <h1 className="mt-2 font-serif text-[24px] font-bold">Almost there</h1>
          <p className="mt-4 text-[12.5px] font-semibold text-muted">Category</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {categories.map((c) => (
              <Chip key={c.name} active={category === c.name} onClick={() => setCategory(c.name)} className="py-1.5">
                {c.emoji} {c.name}
              </Chip>
            ))}
          </div>
          <p className="mt-5 text-[12.5px] font-semibold text-muted">Cuisine</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {cuisineOpts.map((c) => (
              <Chip key={c} active={cuisine === c} onClick={() => setCuisine(c)} className="py-1.5">
                {c}
              </Chip>
            ))}
          </div>
          <div className="mt-5 flex gap-3">
            <Stepper label="Cook time" value={time} set={setTime} unit="min" step={5} />
            <Stepper label="Servings" value={servings} set={setServings} unit="ppl" />
          </div>
        </div>
      )}

      <div className="mt-auto pt-8">
        <PrimaryButton onClick={() => (step < STEPS ? setStep(step + 1) : setPublished(true))}>
          {step < STEPS ? "Continue" : "Publish recipe"}
        </PrimaryButton>
      </div>

      <Modal open={published} onClose={() => setPublished(false)}>
        <div className="mx-auto grid size-16 place-items-center rounded-full bg-gradient-to-br from-[#ff6b4a] to-[#ffa63d] text-white shadow-lg shadow-brand/30">
          <Check size={30} strokeWidth={3} />
        </div>
        <h3 className="mt-4 font-serif text-[22px] font-bold">Recipe published!</h3>
        <p className="mt-1 text-[13px] text-muted">
          “{title || "Your new recipe"}” is now live for {category.toLowerCase()} lovers.
        </p>
        <PrimaryButton onClick={() => router.push(to("/profile"))} className="mt-5 py-3">
          View on profile
        </PrimaryButton>
      </Modal>
    </div>
  );
}
