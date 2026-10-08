"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";
import Header from "./Header";
import { LogoMark } from "./Logo";
import { AppleIcon, GoogleIcon, PrimaryButton } from "./ui";
import { useToast } from "./Toast";
import { to } from "../lib/routes";

function Field({ label, type = "text", placeholder, right, suffix }: { label: string; type?: string; placeholder: string; right?: React.ReactNode; suffix?: React.ReactNode }) {
  return (
    <label className="block">
      <span className="flex items-center justify-between text-[12.5px] font-medium text-muted">
        {label}
        {right}
      </span>
      <span className="relative mt-1.5 block">
        <input
          type={type}
          placeholder={placeholder}
          className="w-full rounded-2xl border border-line bg-[#f7f7f7] px-4 py-3.5 text-[14px] text-ink outline-none transition placeholder:text-[#b5b5b5] focus:border-[#111] focus:bg-white"
        />
        {suffix}
      </span>
    </label>
  );
}

/** Shared sign-in / sign-up layout. */
export default function AuthForm({ mode }: { mode: "signin" | "signup" }) {
  const router = useRouter();
  const toast = useToast();
  const [show, setShow] = useState(false);
  const signin = mode === "signin";
  const next = signin ? to("/home") : to("/onboarding");

  return (
    <div className="flex flex-1 flex-col">
      <Header title="" />
      <div className="flex flex-1 flex-col px-6 pb-8">
        <LogoMark size={40} />
        <h1 className="mt-5 text-[28px] font-extrabold tracking-tight">{signin ? "Welcome back" : "Create your account"}</h1>
        <p className="mt-1 text-[13.5px] text-muted">{signin ? "Sign in to continue your journey" : "Start your weight-gain journey today"}</p>

        <div className="mt-6 space-y-3">
          <button onClick={() => router.push(next)} className="flex w-full items-center justify-center gap-2.5 rounded-full border border-line bg-white py-3.5 text-[14px] font-semibold hover:border-[#111]">
            <GoogleIcon /> Continue with Google
          </button>
          <button onClick={() => router.push(next)} className="flex w-full items-center justify-center gap-2.5 rounded-full border border-line bg-white py-3.5 text-[14px] font-semibold hover:border-[#111]">
            <AppleIcon /> Continue with Apple
          </button>
        </div>

        <div className="my-5 flex items-center gap-3 text-[12px] text-muted">
          <span className="h-px flex-1 bg-line" /> or <span className="h-px flex-1 bg-line" />
        </div>

        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            router.push(next);
          }}
        >
          {!signin && <Field label="Full name" placeholder="Alex Johnson" />}
          <Field label="Email" type="email" placeholder="you@email.com" />
          <Field
            label="Password"
            type={show ? "text" : "password"}
            placeholder="••••••••••"
            right={
              signin && (
                <button type="button" onClick={() => toast("Recovery link sent to your email")} className="text-[12px] font-semibold text-ink">
                  Forgot password?
                </button>
              )
            }
            suffix={
              <button type="button" onClick={() => setShow((s) => !s)} className="absolute right-4 top-1/2 -translate-y-1/2 text-muted hover:text-ink" aria-label={show ? "Hide password" : "Show password"}>
                {show ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            }
          />
          <PrimaryButton className="mt-2">{signin ? "Sign In" : "Sign Up"}</PrimaryButton>
        </form>

        <p className="mt-auto pt-8 text-center text-[13px] text-muted">
          {signin ? "Don't have an account? " : "Already have an account? "}
          <Link href={to(signin ? "/signup" : "/signin")} className="font-semibold text-ink">
            {signin ? "Sign Up" : "Sign In"}
          </Link>
        </p>
      </div>
    </div>
  );
}
