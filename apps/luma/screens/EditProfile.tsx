"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeftRight, Check, ImagePlus, X } from "lucide-react";
import Header from "../components/Header";
import Photo from "../components/Photo";
import { Chip, PrimaryButton } from "../components/ui";
import { useToast } from "../components/Toast";
import { P, allInterests, goals, me, type Goal } from "../lib/data";

const pool = [P.beach, P.paris, P.dinner, P.dog, P.books];

export default function EditProfile() {
  const router = useRouter();
  const toast = useToast();
  const [photos, setPhotos] = useState<string[]>(me.photos);
  const [picked, setPicked] = useState<number | null>(null);
  const [bio, setBio] = useState(me.bio);
  const [answer, setAnswer] = useState(me.prompts[0].a);
  const [interests, setInterests] = useState(me.interests);
  const [goal, setGoal] = useState<Goal>(me.goal);

  // Tap one photo, then another, to swap their order (stand-in for drag & drop)
  const tapPhoto = (i: number) => {
    if (picked === null) return setPicked(i);
    if (picked !== i) {
      const next = [...photos];
      [next[picked], next[i]] = [next[i], next[picked]];
      setPhotos(next);
    }
    setPicked(null);
  };

  const rows = [
    ["Name", "Daniel"],
    ["Age", "28"],
    ["Location", "San Francisco"],
    ["Job", "Software engineer"],
  ];

  return (
    <div className="pb-6">
      <Header
        title="Edit profile"
        right={
          <button
            onClick={() => {
              toast("Profile updated");
              router.back();
            }}
            className="text-[13px] font-semibold text-brand"
          >
            Save
          </button>
        }
      />
      <div className="space-y-6 px-5">
        <section>
          <div className="flex items-center justify-between">
            <p className="text-[14px] font-bold">Photos</p>
            <p className="flex items-center gap-1 text-[11.5px] text-muted">
              <ArrowLeftRight size={12} /> {picked === null ? "Tap two photos to swap" : "Now tap where to move it"}
            </p>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2.5">
            {Array.from({ length: 6 }, (_, i) => {
              const p = photos[i];
              return p ? (
                <button key={p} onClick={() => tapPhoto(i)} className={`relative aspect-[3/4] overflow-hidden rounded-2xl transition ${picked === i ? "ring-4 ring-brand scale-95" : ""}`}>
                  <Photo id={p} w={300} className="h-full w-full">
                    {i === 0 && <span className="absolute bottom-1.5 left-1.5 rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-bold text-brand">Main</span>}
                    <span
                      role="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setPhotos(photos.filter((x) => x !== p));
                        setPicked(null);
                      }}
                      className="absolute right-1 top-1 grid size-6 place-items-center rounded-full bg-black/50 text-white"
                      aria-label="Remove photo"
                    >
                      <X size={13} />
                    </span>
                  </Photo>
                </button>
              ) : (
                <button
                  key={i}
                  onClick={() => setPhotos([...photos, pool.find((x) => !photos.includes(x))!])}
                  className="flex aspect-[3/4] items-center justify-center rounded-2xl border-2 border-dashed border-brand/30 bg-brand-soft text-brand"
                  aria-label="Add photo"
                >
                  <ImagePlus size={22} />
                </button>
              );
            })}
          </div>
        </section>

        <section>
          <p className="text-[14px] font-bold">About me</p>
          <textarea
            value={bio}
            onChange={(e) => setBio(e.target.value.slice(0, 300))}
            rows={4}
            className="mt-2 w-full resize-none rounded-2xl border border-line bg-white p-4 text-[14px] leading-relaxed outline-none focus:border-brand"
          />
          <p className="text-right text-[11px] text-muted">{bio.length}/300</p>
        </section>

        <section>
          <p className="text-[14px] font-bold">{me.prompts[0].q}</p>
          <textarea
            value={answer}
            onChange={(e) => setAnswer(e.target.value.slice(0, 150))}
            rows={2}
            className="mt-2 w-full resize-none rounded-2xl bg-gradient-to-br from-[#fff0f3] to-[#f1eeff] p-4 font-serif text-[16px] outline-none"
          />
        </section>

        <section>
          <p className="text-[14px] font-bold">Interests</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {allInterests.map((i) => {
              const on = interests.includes(i);
              return (
                <Chip key={i} active={on} onClick={() => setInterests(on ? interests.filter((x) => x !== i) : [...interests, i])} className="py-1.5">
                  {on && <Check size={12} strokeWidth={3} />}
                  {i}
                </Chip>
              );
            })}
          </div>
        </section>

        <section>
          <p className="text-[14px] font-bold">Looking for</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {goals.map((g) => (
              <Chip key={g} active={goal === g} onClick={() => setGoal(g)}>
                {g}
              </Chip>
            ))}
          </div>
        </section>

        <section className="divide-y divide-line rounded-3xl bg-white px-4 shadow-sm">
          {rows.map(([k, v]) => (
            <div key={k} className="flex items-center justify-between py-3.5 text-[14px]">
              <span className="text-muted">{k}</span>
              <span className="font-semibold">{v}</span>
            </div>
          ))}
        </section>

        <PrimaryButton
          onClick={() => {
            toast("Profile updated");
            router.back();
          }}
        >
          Save changes
        </PrimaryButton>
      </div>
    </div>
  );
}
