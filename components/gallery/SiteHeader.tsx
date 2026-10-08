import Link from "next/link";
import { LayoutGrid } from "lucide-react";
import { site } from "@/lib/site";
import UserMenu from "./UserMenu";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-[#fafaf9]/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link href="/" className="flex items-center gap-2 text-[16px] font-extrabold">
          <span className="grid size-8 place-items-center rounded-lg bg-zinc-900 text-white">
            <LayoutGrid size={17} />
          </span>
          {site.name}
        </Link>
        <div className="flex items-center gap-2.5">
          <Link href="/#browse" className="hidden rounded-full bg-zinc-900 px-4 py-2 text-[13px] font-semibold text-white hover:bg-zinc-700 sm:block">
            Browse UIs
          </Link>
          <UserMenu />
        </div>
      </div>
    </header>
  );
}
