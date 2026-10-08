import Link from "next/link";
import { LogoMark } from "../components/Logo";
import Photo from "../components/Photo";
import { P } from "../lib/data";
import { to } from "../lib/routes";

export default function Welcome() {
  return (
    <div className="flex flex-1 flex-col bg-white px-6 pb-8 pt-16 md:pt-20">
      <LogoMark size={44} />
      <h1 className="mt-6 text-[34px] font-extrabold leading-[1.08] tracking-tight">
        Finally, an AI coach built for gaining weight.
      </h1>
      <p className="mt-3 max-w-[290px] text-[14px] leading-relaxed text-muted">Track calories, scan meals, and build muscle — all in one simple app.</p>

      <Photo id={P.before} w={800} className="mx-auto mt-5 w-full flex-1 rounded-[28px]" alt="Smiling man">
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-white/70 to-transparent" />
      </Photo>

      <Link href={to("/signup")} className="mt-6 flex w-full items-center justify-center rounded-full bg-[#111] py-4 text-[15px] font-semibold text-white shadow-lg shadow-black/15">
        Get Started
      </Link>
      <p className="mt-4 text-center text-[13px] text-muted">
        Already have an account?{" "}
        <Link href={to("/signin")} className="font-semibold text-ink">
          Sign in
        </Link>
      </p>
    </div>
  );
}
