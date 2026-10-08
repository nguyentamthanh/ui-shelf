import { to } from "../lib/routes";
import Link from "next/link";
import { Leaf, Recycle } from "lucide-react";

function Illustration() {
  return (
    <div className="relative h-[300px] w-full shrink-0">
      <svg viewBox="0 0 390 300" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMax slice">
        {/* skyline */}
        <g fill="#d4e8d5">
          <rect x="40" y="70" width="34" height="140" rx="3" />
          <rect x="80" y="40" width="26" height="170" rx="3" />
          <rect x="250" y="55" width="30" height="155" rx="3" />
          <rect x="285" y="85" width="40" height="125" rx="3" />
          <rect x="330" y="30" width="28" height="180" rx="3" />
        </g>
        <g fill="#c4dfc6">
          <rect x="112" y="95" width="30" height="115" rx="3" />
          <rect x="220" y="100" width="26" height="110" rx="3" />
        </g>
        {/* windows */}
        <g fill="#e7f3e7">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <rect key={`a${i}`} x="86" y={52 + i * 22} width="14" height="8" rx="1.5" />
          ))}
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <rect key={`b${i}`} x="336" y={42 + i * 22} width="16" height="8" rx="1.5" />
          ))}
        </g>
        {/* house */}
        <g>
          <rect x="275" y="150" width="70" height="55" fill="#f4faf3" />
          <path d="M268 152 L310 120 L352 152 Z" fill="#c8e1c9" />
          <rect x="300" y="172" width="16" height="33" fill="#d7ebd7" />
        </g>
        {/* clouds */}
        <g fill="white" opacity="0.9">
          <ellipse cx="320" cy="20" rx="26" ry="9" />
          <ellipse cx="335" cy="14" rx="14" ry="9" />
        </g>
        {/* ground */}
        <path d="M0 220 Q 195 185 390 215 V300 H0 Z" fill="#cfe7c9" />
        <path d="M0 250 Q 195 225 390 255 V300 H0 Z" fill="#b9dcb1" />
        {/* bushes */}
        <g fill="#5fae55">
          <circle cx="30" cy="215" r="34" />
          <circle cx="70" cy="235" r="28" />
          <circle cx="345" cy="225" r="32" />
          <circle cx="375" cy="210" r="26" />
        </g>
        <g fill="#3f8f3a">
          <circle cx="10" cy="240" r="24" />
          <circle cx="98" cy="252" r="20" />
          <circle cx="300" cy="248" r="22" />
          <circle cx="388" cy="245" r="26" />
        </g>
        {/* leaves */}
        <g fill="#4caf50">
          <path d="M120 200 q -30 -40 -8 -80 q 26 40 8 80z" />
          <path d="M275 205 q 30 -38 10 -78 q -28 38 -10 78z" />
        </g>
        <g fill="#2e7d32">
          <path d="M108 215 q -40 -20 -50 -60 q 42 10 50 60z" />
          <path d="M288 218 q 40 -18 52 -56 q -44 8 -52 56z" />
        </g>
        {/* bin shadow */}
        <ellipse cx="195" cy="268" rx="82" ry="10" fill="#2e7d32" opacity="0.18" />
        {/* bin body */}
        <path d="M128 128 H262 L250 262 Q249 268 243 268 H147 Q141 268 140 262 Z" fill="#2e7d32" />
        <path d="M128 128 H262 L259 160 H131 Z" fill="#256b29" />
        {/* lid */}
        <rect x="116" y="108" width="158" height="24" rx="7" fill="#388e3c" />
        <rect x="170" y="98" width="50" height="14" rx="5" fill="#2e7d32" />
        {/* wheels */}
        <circle cx="152" cy="268" r="8" fill="#1b5e20" />
        <circle cx="238" cy="268" r="8" fill="#1b5e20" />
      </svg>
      <div className="absolute left-1/2 top-[186px] -translate-x-1/2 -translate-y-1/2 text-white">
        <Recycle size={64} strokeWidth={2.2} />
      </div>
    </div>
  );
}

export default function Welcome() {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-gradient-to-b from-[#f3faf2] via-[#eaf5e9] to-[#e2f1df]">
      <div className="px-7 pt-10">
        <div className="flex items-center gap-3">
          <div className="grid size-16 place-items-center rounded-[22px] bg-gradient-to-br from-[#43a047] to-[#1b5e20] text-white shadow-lg shadow-green-800/20">
            <Leaf size={34} fill="currentColor" fillOpacity={0.25} />
          </div>
          <div>
            <p className="text-[26px] font-extrabold leading-none text-brand-dark">EcoCycle</p>
            <p className="mt-1 text-[12px] text-muted">Less Waste, A Greener Future</p>
          </div>
        </div>

        <h1 className="mt-10 text-[28px] font-extrabold leading-tight">
          Manage Your Waste
          <br />
          for a Cleaner
          <br />
          Tomorrow
        </h1>
        <p className="mt-3 max-w-[260px] text-[14px] leading-relaxed text-muted">
          Sort, schedule, and track your waste collection — all in one app.
        </p>
      </div>

      <div className="mt-auto">
        <Illustration />
        <div className="space-y-3 bg-[#cfe7c9] px-7 pb-10 pt-2">
          <Link
            href={to("/home")}
            className="block w-full rounded-2xl bg-brand py-4 text-center text-[15px] font-semibold text-white shadow-lg shadow-green-900/20 transition hover:bg-brand-dark active:scale-[0.98]"
          >
            Get Started
          </Link>
          <Link href={to("/home")} className="block text-center text-[13px] font-medium text-brand-dark hover:underline">
            I already have an account
          </Link>
        </div>
      </div>
    </div>
  );
}
