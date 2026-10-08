/* eslint-disable @next/next/no-img-element */
import { photo } from "../lib/data";

/** Destination photo with a soft gradient placeholder (shown while loading or when offline). */
export default function Photo({
  id,
  w = 800,
  alt = "",
  className = "",
  tone = "light",
  children,
}: {
  id: string;
  w?: number;
  alt?: string;
  className?: string;
  /** placeholder tone — use "dark" when white text sits on the photo */
  tone?: "light" | "dark";
  children?: React.ReactNode;
}) {
  const placeholder =
    tone === "dark" ? "from-[#16324f] via-[#2c5f8a] to-[#c97b4f]" : "from-sky-200 via-blue-200 to-orange-100";
  return (
    <div
      className={`${/\babsolute\b|\babsolute!/.test(className) ? "" : "relative"} overflow-hidden bg-gradient-to-br ${placeholder} ${className}`}
    >
      <img src={photo(id, w)} alt={alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      {children}
    </div>
  );
}
