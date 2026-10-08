import { notFound } from "next/navigation";
import { apps, getApp } from "@/apps/registry";

export const dynamicParams = false;

export function generateStaticParams() {
  return apps.flatMap((a) =>
    a.meta.screens.map((s) => ({ slug: a.meta.slug, screen: s.path ? s.path.split("/") : [] })),
  );
}

export default async function DemoScreen({ params }: PageProps<"/demo/[slug]/[[...screen]]">) {
  const { slug, screen } = await params;
  const Screen = getApp(slug)?.screens[(screen ?? []).join("/")];
  if (!Screen) notFound();
  return <Screen />;
}
