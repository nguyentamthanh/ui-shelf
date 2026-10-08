"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, Eye, EyeOff } from "lucide-react";
import Header from "./Header";
import Logo from "./Logo";
import { AppleIcon, GoogleIcon, PrimaryButton } from "./ui";
import { useToast } from "./Toast";
import { to } from "../lib/routes";

function Field({ label, type = "text", placeholder, right }: { label: string; type?: string; placeholder: string; right?: React.ReactNode }) {
  return (
    <label className="block">
      <span className="flex items-center justify-between text-[12.5px] font-medium text-muted">
        {label}
        {right}
      </span>
      <input
        type={type}
        placeholder={placeholder}
        className="mt-1.5 w-full rounded-2xl border border-line bg-white px-4 py-3.5 text-[14px] outline-none transition placeholder:text-gray-400 focus:border-brand focus:ring-4 focus:ring-brand/10"
      />
    </label>
  );
}

/** Shared sign-in / sign-up layout. */
export default function AuthForm({ mode }: { mode: "signin" | "signup" }) {
  const router = useRouter();
  const toast = useToast();
  const [show, setShow] = useState(false);
  const [remember, setRemember] = useState(true);
  const signin = mode === "signin";
  const next = signin ? to("/home") : to("/preferences");

  const password = (
    <div className="relative">
      <Field
        label="Password"
        type={show ? "text" : "password"}
        placeholder="••••••••••"
        right={
          signin && (
            <button type="button" onClick={() => toast("Password reset link sent")} className="text-[12px] font-semibold text-brand">
              Forgot?
            </button>
          )
        }
      />
      <button
        type="button"
        onClick={() => setShow((s) => !s)}
        className="absolute bottom-3.5 right-4 text-muted hover:text-ink"
        aria-label={show ? "Hide password" : "Show password"}
      >
        {show ? <EyeOff size={18} /> : <Eye size={18} />}
      </button>
    </div>
  );

  return (
    <div className="flex flex-1 flex-col">
      <Header title="" />
      <div className="flex flex-1 flex-col px-6 pb-8">
        <div className="mt-2 flex justify-center">
          <Logo size={26} />
        </div>
        <h1 className="mt-6 text-center text-[24px] font-bold tracking-tight">{signin ? "Welcome back" : "Create your account"}</h1>
        <p className="mt-1 text-center text-[13.5px] text-muted">
          {signin ? "Sign in to continue your adventures" : "Start your journey with Roamly"}
        </p>

        <form
          className="mt-8 space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            router.push(next);
          }}
        >
          {!signin && <Field label="Full name" placeholder="Emma Johnson" />}
          <Field label="Email" type="email" placeholder="hello@roamly.com" />
          {password}
          {signin && (
            <button type="button" onClick={() => setRemember((r) => !r)} className="flex items-center gap-2 text-[13px] text-muted">
              <span className={`grid size-5 place-items-center rounded-md border transition ${remember ? "border-brand bg-brand text-white" : "border-gray-300 bg-white"}`}>
                {remember && <Check size={13} strokeWidth={3} />}
              </span>
              Remember me
            </button>
          )}
          <PrimaryButton className="mt-2">{signin ? "Sign In" : "Create Account"}</PrimaryButton>
        </form>

        <div className="mt-7 flex items-center gap-3 text-[12px] text-muted">
          <span className="h-px flex-1 bg-line" /> or continue with <span className="h-px flex-1 bg-line" />
        </div>
        <div className="mt-5 flex justify-center gap-4">
          <button onClick={() => router.push(next)} className="grid size-14 place-items-center rounded-full border border-line bg-white shadow-sm hover:border-brand/40" aria-label="Google">
            <GoogleIcon size={22} />
          </button>
          <button onClick={() => router.push(next)} className="grid size-14 place-items-center rounded-full border border-line bg-white shadow-sm hover:border-brand/40" aria-label="Apple">
            <AppleIcon size={22} />
          </button>
        </div>

        <p className="mt-auto pt-8 text-center text-[13px] text-muted">
          {signin ? "Don't have an account? " : "Already have an account? "}
          <Link href={to(signin ? "/signup" : "/signin")} className="font-semibold text-brand">
            {signin ? "Sign up" : "Sign in"}
          </Link>
        </p>
      </div>
    </div>
  );
}
