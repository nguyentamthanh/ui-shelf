"use client";

import { to } from "../lib/routes";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

export default function Header({
  title,
  back = true,
  right,
}: {
  title: string;
  back?: boolean;
  right?: React.ReactNode;
}) {
  const router = useRouter();
  return (
    <header className="flex h-14 shrink-0 items-center gap-3 px-5">
      {back && (
        <button
          onClick={() => (window.history.length > 1 ? router.back() : router.push(to("/home")))}
          className="-ml-2 grid size-9 place-items-center rounded-full hover:bg-gray-100"
          aria-label="Back"
        >
          <ArrowLeft size={22} />
        </button>
      )}
      <h1 className="flex-1 text-[19px] font-bold">{title}</h1>
      {right}
    </header>
  );
}
