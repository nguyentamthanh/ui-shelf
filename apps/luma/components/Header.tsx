"use client";

import { useRouter } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { to } from "../lib/routes";

export default function Header({
  title,
  subtitle,
  back = true,
  right,
}: {
  title: string;
  subtitle?: string;
  back?: boolean;
  right?: React.ReactNode;
}) {
  const router = useRouter();
  return (
    <header className="grid h-14 shrink-0 grid-cols-[40px_1fr_40px] items-center px-4">
      {back ? (
        <button
          onClick={() => (window.history.length > 1 ? router.back() : router.push(to("/home")))}
          className="grid size-10 place-items-center rounded-full hover:bg-gray-100"
          aria-label="Back"
        >
          <ChevronLeft size={24} />
        </button>
      ) : (
        <span />
      )}
      <div className="text-center leading-tight">
        <h1 className="text-[17px] font-bold">{title}</h1>
        {subtitle && <p className="text-[11px] text-muted">{subtitle}</p>}
      </div>
      <div className="flex justify-end">{right}</div>
    </header>
  );
}
