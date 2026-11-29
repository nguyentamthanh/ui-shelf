import fs from "node:fs/promises";
import path from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Download, ExternalLink } from "lucide-react";
import { apps, getApp } from "@/apps/registry";
import { clonePrompt } from "@/apps/clone-sites/prompt.mjs";
import CopyPromptButton from "@/components/gallery/CopyPromptButton";
import DevicePreview from "@/components/gallery/DevicePreview";
import SiteHeader from "@/components/gallery/SiteHeader";

export const dynamicParams = false;

export function generateStaticParams() {
  return apps.map((a) => ({ slug: a.meta.slug }));
}

export async function generateMetadata({ params }: PageProps<"/ui/[slug]">): Promise<Metadata> {
  const app = getApp((await params).slug);
  return app ? { title: `${app.meta.name} UI`, description: app.meta.description || app.meta.tagline } : {};
}

export default async function AppDetailPage({ params }: PageProps<"/ui/[slug]">) {
  const app = getApp((await params).slug);
  if (!app) notFound();
  const { meta } = app;
  const prompt = meta.capturedSite
    ? clonePrompt(meta.slug, meta.name, meta.tagline)
    : await fs.readFile(path.join(process.cwd(), "apps", meta.slug, "AI_PROMPT.md"), "utf8");

  return (
    <div className="min-h-dvh">
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-5 pb-20 pt-8">
        <Link href="/" className="inline-flex items-center gap-1.5 text-[13px] font-medium text-muted hover:text-ink">
          <ArrowLeft size={15} /> All UIs
        </Link>

        <div className="mt-8">
          <DevicePreview slug={meta.slug} screens={meta.screens} platform={meta.platform} poster={meta.capturedSite ? `/clone-covers/${meta.slug}.webp` : undefined}>
            <div className="flex flex-wrap gap-1.5">
              <span className="rounded-md bg-zinc-900 px-2 py-0.5 text-[11px] font-medium text-white">{meta.platform}</span>
              {meta.tags
                .filter((t) => t !== meta.platform)
                .map((t) => (
                  <span key={t} className="rounded-md bg-zinc-100 px-2 py-0.5 text-[11px] font-medium text-muted">
                    {t}
                  </span>
                ))}
            </div>
            <h1 className="mt-4 text-[36px] font-extrabold leading-tight tracking-tight">{meta.name}</h1>
            <p className="mt-1 text-[16px] font-medium text-muted">{meta.tagline}</p>
            {meta.description && <p className="mt-4 max-w-xl text-[14px] leading-relaxed">{meta.description}</p>}

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`/downloads/${meta.slug}.zip`}
                download
                className="flex items-center gap-2 rounded-xl bg-zinc-900 px-5 py-3 text-[14px] font-semibold text-white transition hover:bg-zinc-700"
              >
                <Download size={17} /> Download code (.zip)
              </a>
              <CopyPromptButton prompt={prompt} captureSlug={meta.capturedSite ? meta.slug : undefined} />
              <a
                href={`/demo/${meta.slug}`}
                target="_blank"
                className="flex items-center gap-2 rounded-xl px-4 py-3 text-[14px] font-semibold text-muted hover:text-ink"
              >
                <ExternalLink size={16} /> Full demo
              </a>
            </div>
            <p className="mt-3 text-[12px] text-muted">
              {meta.capturedSite ? "The prompt links to the captured source and media and describes how to reproduce and verify this demo." : meta.platform === "Web"
                ? "Next.js 16 · React 19 · full HTML page · Three.js · responsive desktop / tablet / mobile"
                : "Next.js 16 · React 19 · Tailwind CSS 4 · lucide-react · mock data, no backend"}
            </p>
            {meta.credit && (
              <p className="mt-2 text-[12px] text-muted">
                Source:{" "}
                <a href={meta.credit.href} target="_blank" rel="noreferrer" className="font-semibold text-ink underline underline-offset-2">
                  {meta.credit.label}
                </a>{" "}
                · {meta.credit.license} license (notice included in the download)
              </p>
            )}

            {meta.colors.length > 0 && <h2 className="mt-10 text-[15px] font-bold">Colors</h2>}
            <div className="mt-3 flex flex-wrap gap-3">
              {meta.colors.map((c) => (
                <div key={c.name} className="flex items-center gap-2.5 rounded-xl border border-line bg-white p-2 pr-3.5">
                  <span className="size-8 rounded-lg border border-black/5" style={{ backgroundColor: c.hex }} />
                  <span>
                    <span className="block text-[12px] font-semibold">{c.name}</span>
                    <span className="block font-mono text-[11px] uppercase text-muted">{c.hex}</span>
                  </span>
                </div>
              ))}
            </div>

            <h2 className="mt-10 text-[15px] font-bold">Build it with AI</h2>
            <ol className="mt-3 space-y-3 text-[13px] leading-relaxed">
              <li className="rounded-xl border border-line bg-white p-4">
                {meta.capturedSite ? <><b>1. Open the demo.</b> Try the opening sequence and the main controls on desktop and phone.</> : <><b>1. Run it.</b> Unzip, then run{" "}
                <code className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-[12px]">npm install &amp;&amp; npm run dev</code>.
                </>}
              </li>
              <li className="rounded-xl border border-line bg-white p-4">
                {meta.capturedSite ? <><b>2. Copy the prompt.</b> Paste it into your AI tool with access to the ZIP or its extracted project.</> : <><b>2. Give your AI the spec.</b> Open the folder in Claude Code, Cursor or similar and say{" "}
                <i>&quot;Read AI_PROMPT.md and follow it&quot;</i> — or paste the copied prompt.
                </>}
              </li>
              <li className="rounded-xl border border-line bg-white p-4">
                {meta.capturedSite ? <><b>3. Test the result.</b> Run through the interactions listed in the prompt on desktop and phone.</> : <><b>3. Ask for the real thing.</b> e.g. <i>&quot;Replace the mock data in lib/data.ts with my REST API at …, add auth
                and persist pickups.&quot;</i></>}
              </li>
            </ol>
          </DevicePreview>
        </div>
      </main>
    </div>
  );
}
