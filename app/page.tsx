import { Code2, Download, Sparkles } from "lucide-react";
import { allTags, apps } from "@/apps/registry";
import GalleryGrid from "@/components/gallery/GalleryGrid";
import SiteHeader from "@/components/gallery/SiteHeader";
import { coverUrl } from "@/lib/covers";
import { site } from "@/lib/site";

const steps = [
  { icon: Code2, title: "Pick a UI", text: "Click through a live, interactive demo of every screen." },
  { icon: Download, title: "Download the code", text: "Get a ready-to-run Next.js + Tailwind project as a .zip." },
  { icon: Sparkles, title: "Let AI build the rest", text: "Hand the included AI_PROMPT.md to Claude or Cursor to wire up real data." },
];

export default function GalleryPage() {
  return (
    <div className="min-h-dvh">
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-5 pb-20">
        <section className="py-14 sm:py-20">
          <p className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1 text-[12px] font-medium text-muted">
            <Sparkles size={13} /> Free · No sign-up · AI-ready
          </p>
          <h1 className="mt-5 max-w-2xl text-[40px] font-extrabold leading-[1.05] tracking-tight sm:text-[56px]">
            {site.tagline}.
          </h1>
          <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-muted">{site.description}</p>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {steps.map(({ icon: Icon, title, text }, i) => (
              <div key={title} className="rounded-2xl border border-line bg-white p-5">
                <div className="flex items-center gap-3">
                  <span className="grid size-9 place-items-center rounded-lg bg-zinc-900 text-white">
                    <Icon size={18} />
                  </span>
                  <span className="text-[12px] font-semibold text-muted">STEP {i + 1}</span>
                </div>
                <p className="mt-4 text-[15px] font-bold">{title}</p>
                <p className="mt-1 text-[13px] leading-relaxed text-muted">{text}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="browse">
          <h2 className="mb-5 text-[22px] font-bold">Browse UIs</h2>
          <GalleryGrid apps={apps.map(({ meta }) => ({
            slug: meta.slug, name: meta.name, tagline: meta.tagline, description: meta.description,
            platform: meta.platform, tags: meta.tags, screenCount: meta.screens.length, cover: coverUrl(meta.slug),
          }))} tags={allTags} />
        </section>
      </main>
    </div>
  );
}
