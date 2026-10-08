import Link from "next/link";
import { Mail } from "lucide-react";
import Photo from "../components/Photo";
import { AppleIcon, GoogleIcon } from "../components/ui";
import { P } from "../lib/data";
import { to } from "../lib/routes";

export default function Welcome() {
  return (
    <div className="relative flex flex-1 flex-col">
      <Photo id={P.shrimpPasta} w={900} tone="dark" className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black/0 via-black/30 to-black/85" />
      </Photo>

      <div className="relative mt-auto px-6 pb-10">
        <h1 className="font-serif text-[36px] font-bold leading-[1.05] text-white">
          Cook something
          <br />
          amazing tonight
        </h1>
        <p className="mt-3 text-[14.5px] leading-relaxed text-white/85">
          Join thousands of home cooks sharing recipes &amp; love
        </p>

        <div className="mt-8 space-y-3">
          <Link
            href={to("/signup")}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#ff6b4a] to-[#ffa63d] py-4 text-[15px] font-semibold text-white shadow-lg shadow-black/30"
          >
            <Mail size={18} /> Continue with email
          </Link>
          <Link href={to("/preferences")} className="flex w-full items-center justify-center gap-2.5 rounded-full bg-white py-4 text-[15px] font-semibold text-ink hover:bg-white/90">
            <GoogleIcon /> Continue with Google
          </Link>
          <Link href={to("/preferences")} className="flex w-full items-center justify-center gap-2.5 rounded-full bg-white py-4 text-[15px] font-semibold text-ink hover:bg-white/90">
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
          By continuing, you agree to our
          <br />
          Terms of Service and Privacy Policy
        </p>
      </div>
    </div>
  );
}
