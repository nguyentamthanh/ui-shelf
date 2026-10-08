import Link from "next/link";
import { Mail } from "lucide-react";
import Logo from "../components/Logo";
import Photo from "../components/Photo";
import { AppleIcon, GoogleIcon } from "../components/ui";
import { P } from "../lib/data";
import { to } from "../lib/routes";

export default function Welcome() {
  return (
    <div className="relative flex flex-1 flex-col">
      <Photo id={P.couple} w={900} tone="dark" className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/20 to-black/85" />
      </Photo>
      <div className="relative flex justify-center pt-14">
        <Logo light size={26} />
      </div>

      <div className="relative mt-auto px-6 pb-10">
        <h1 className="font-serif text-[38px] font-semibold leading-[1.05] text-white">Find something real</h1>
        <p className="mt-3 text-[14.5px] leading-relaxed text-white/85">
          Thoughtful profiles and personality-based matching for people who want genuine connection.
        </p>

        <div className="mt-8 space-y-3">
          <Link
            href={to("/signup")}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#ff5f7e] to-[#8e7cff] py-4 text-[15px] font-semibold text-white shadow-lg shadow-black/30"
          >
            <Mail size={18} /> Continue with email
          </Link>
          <Link href={to("/setup")} className="flex w-full items-center justify-center gap-2.5 rounded-full bg-white py-4 text-[15px] font-semibold text-ink hover:bg-white/90">
            <GoogleIcon /> Continue with Google
          </Link>
          <Link href={to("/setup")} className="flex w-full items-center justify-center gap-2.5 rounded-full bg-white py-4 text-[15px] font-semibold text-ink hover:bg-white/90">
            <AppleIcon /> Continue with Apple
          </Link>
        </div>

        <p className="mt-5 text-center text-[13px] text-white/85">
          Already have an account?{" "}
          <Link href={to("/signin")} className="font-semibold text-white hover:underline">
            Sign in
          </Link>
        </p>
        <p className="mt-3 text-center text-[11px] leading-relaxed text-white/60">
          By continuing, you agree to our Terms of Service
          <br />
          and Privacy Policy
        </p>
      </div>
    </div>
  );
}
