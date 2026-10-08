"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Phone } from "lucide-react";
import Header from "./Header";
import { LogoMark } from "./Logo";
import { AppleIcon, Field, GlassButton, GoogleIcon, PrimaryButton } from "./ui";
import { useToast } from "./Toast";
import { to } from "../lib/routes";

/** Shared sign-in / create-account layout. */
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
        <div className="flex flex-col items-center text-center">
          <LogoMark size={56} />
          <h1 className="mt-4 text-[28px] font-extrabold tracking-tight text-[#075a92]">{signin ? "Welcome Back" : "Create Account"}</h1>
          <p className="mt-1 text-[13.5px] text-muted">{signin ? "Sign in to manage your smile" : "Join DentaCare in less than a minute"}</p>
        </div>

        <form
          className="mt-6 space-y-3.5"
          onSubmit={(e) => {
            e.preventDefault();
            router.push(next);
          }}
        >
          {!signin && <Field placeholder="Full name" />}
          <Field type="email" placeholder="Email address" />
          <Field
            type={show ? "text" : "password"}
            placeholder="Password"
            suffix={
              <button type="button" onClick={() => setShow((s) => !s)} className="absolute right-5 top-1/2 -translate-y-1/2 text-muted hover:text-ink" aria-label={show ? "Hide password" : "Show password"}>
                {show ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            }
          />
          {signin && (
            <button type="button" onClick={() => toast("Recovery link sent to your email")} className="block w-full text-right text-[12.5px] font-semibold text-[#1aa7d9]">
              Forgot password?
            </button>
          )}
          <PrimaryButton className="mt-1">{signin ? "Sign In" : "Create Account"}</PrimaryButton>
        </form>

        <div className="my-5 flex items-center gap-3 text-[12px] text-muted">
          <span className="h-px flex-1 bg-[#d3e9f6]" /> or continue with <span className="h-px flex-1 bg-[#d3e9f6]" />
        </div>

        <div className="space-y-2.5">
          <GlassButton onClick={() => router.push(next)} className="py-3.5 text-[14px]">
            <GoogleIcon /> Google
          </GlassButton>
          <GlassButton onClick={() => router.push(next)} className="py-3.5 text-[14px]">
            <AppleIcon /> Apple
          </GlassButton>
          <GlassButton onClick={() => toast("We sent a code to your phone")} className="py-3.5 text-[14px]">
            <Phone size={17} /> Phone number
          </GlassButton>
        </div>

        <p className="mt-auto pt-6 text-center text-[13px] text-muted">
          {signin ? "New to DentaCare? " : "Already have an account? "}
          <Link href={to(signin ? "/signup" : "/signin")} className="font-semibold text-[#1aa7d9]">
            {signin ? "Create account" : "Sign in"}
          </Link>
        </p>
      </div>
    </div>
  );
}
