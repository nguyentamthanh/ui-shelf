import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { apps, getApp } from "@/apps/registry";

export const dynamicParams = false;

export function generateStaticParams() {
  return apps.map((a) => ({ slug: a.meta.slug }));
}

export async function generateMetadata({ params }: LayoutProps<"/demo/[slug]">): Promise<Metadata> {
  const app = getApp((await params).slug);
  return { title: app ? `${app.meta.name} – Live demo` : "Demo" };
}

export default async function DemoLayout({ children, params }: LayoutProps<"/demo/[slug]">) {
  const app = getApp((await params).slug);
  if (!app) notFound();
  return <app.Frame>{children}</app.Frame>;
}
