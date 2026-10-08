/* eslint-disable @next/next/no-img-element */
import { photo } from "../lib/data";

/** Photo with an icy gradient placeholder (shown while loading or when offline). */
export default function Photo({ id, w = 600, alt = "", className = "", children }: { id: string; w?: number; alt?: string; className?: string; children?: React.ReactNode }) {
  return (
    <div className={`${/\babsolute\b/.test(className) ? "" : "relative"} overflow-hidden bg-gradient-to-br from-[#eaf6ff] via-[#d6efff] to-[#bfe6fa] ${className}`}>
      <img src={photo(id, w)} alt={alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      {children}
    </div>
  );
}
