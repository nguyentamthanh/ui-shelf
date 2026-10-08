import Link from "next/link";
import Logo from "../components/Logo";
import { ToothHero } from "../components/Art3D";
import { to } from "../lib/routes";

export default function Welcome() {
  return (
    <div className="relative flex flex-1 flex-col overflow-hidden bg-gradient-to-b from-[#e3f4ff] via-[#f3fbff] to-white px-6 pb-8 pt-16 md:pt-20">
      <div className="absolute -right-16 top-10 size-64 rounded-full bg-[#8af5ff]/40 blur-3xl" />
      <div className="relative flex justify-center">
        <Logo size={24} />
      </div>
      <div className="relative flex flex-1 items-center justify-center">
        <ToothHero size={270} />
      </div>
      <div className="relative rounded-[32px] border border-white bg-white/70 p-6 text-center shadow-[0_20px_50px_-20px_rgba(7,90,146,0.35)] backdrop-blur-xl">
        <h1 className="text-[30px] font-extrabold leading-tight tracking-tight text-[#075a92]">Healthy Smile,<br />Confident You</h1>
        <p className="mt-2 text-[13.5px] leading-relaxed text-muted">Find top dentists, book in seconds and track every treatment — all in one place.</p>
        <Link href={to("/signup")} className="mt-5 flex w-full items-center justify-center rounded-full bg-gradient-to-r from-[#24d4df] to-[#3ba5ff] py-4 text-[15px] font-semibold text-white shadow-lg shadow-[#24d4df]/35">
          Get Started
        </Link>
        <Link href={to("/signin")} className="mt-2.5 flex w-full items-center justify-center rounded-full border border-white bg-white/80 py-3.5 text-[15px] font-semibold text-[#075a92]">
          Sign In
        </Link>
      </div>
    </div>
  );
}
