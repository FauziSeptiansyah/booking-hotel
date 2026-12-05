"use client";
import React from "react";
import { usePathname } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/src/context/LanguageContext";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { dict } = useLanguage();

  const titles: Record<string, [string, string]> = {
    login: [dict.auth.login.title, dict.auth.login.subtitle],
    regist: [dict.auth.register.title, dict.auth.register.subtitle],
    "forgot-password": [dict.auth.forgotPassword.title, dict.auth.forgotPassword.subtitle],
    "reset-password": [dict.auth.resetPassword.title, dict.auth.resetPassword.subtitle],
  };
  const matchedKey = Object.keys(titles).find((key) => pathname?.includes(key));
  const [title, subtitle] = titles[matchedKey ?? "regist"];

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-[#050505] overflow-hidden selection:bg-amber-500/30">

      {/* --- LEFT SIDE: VISUAL ART --- */}
      <div className="hidden lg:block relative overflow-hidden border-r border-white/5">
        <div className="absolute inset-0 bg-black/40 z-10" />

        {/* Ambient Glow */}
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-amber-500/[0.04] blur-[120px] rounded-full" />

        <img
          src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000"
          className="absolute inset-0 w-full h-full object-cover grayscale scale-110 animate-pulse duration-[10s]"
          alt="Luxury Interior"
        />

        <div className="absolute inset-0 z-20 p-20 flex flex-col justify-between">
          <Link href="/" className="group inline-flex items-center gap-4 text-[9px] font-bold uppercase tracking-[0.5em] text-slate-500 hover:text-amber-500 transition-all">
            <ArrowLeft size={14} className="group-hover:-translate-x-2 transition-transform" />
            Back to Sanctuary
          </Link>

          <div className="space-y-8">
            <div className="space-y-4">
              <span className="text-amber-500 font-bold tracking-[0.8em] uppercase text-[9px] block">Exclusive Access</span>
              <h2 className="text-7xl font-serif text-white leading-[0.85] italic tracking-tighter">
                Experience <br /> <span className="text-slate-800 not-italic">Transcendence.</span>
              </h2>
            </div>
            <p className="text-slate-500 max-w-sm text-[10px] uppercase tracking-[0.4em] leading-relaxed font-bold">
              Enter the gateway to the world&apos;s most prestigious residences.
            </p>
          </div>
        </div>

        {/* Decorative Text */}
        <div className="absolute -bottom-10 -left-10 text-[15vw] font-serif italic text-white/[0.02] leading-none select-none pointer-events-none">
           Refinement.
        </div>
      </div>

      {/* --- RIGHT SIDE: FORM --- */}
      <div className="flex items-center justify-center p-8 md:p-24 bg-[#080808] relative">
        <div className="w-full max-w-md space-y-16 relative z-10">
          <div className="space-y-4">
            <span className="text-amber-500 font-bold tracking-[0.8em] uppercase text-[9px]">
              Authentication
            </span>
            <h1 className="text-5xl md:text-6xl font-serif text-white tracking-tighter leading-none">
              {title} <br /> <span className="italic text-slate-800 font-light">{subtitle}</span>
            </h1>
          </div>

          <div className="animate-in fade-in slide-in-from-bottom-4 duration-1000">
            {children}
          </div>

          <p className="text-center text-slate-700 text-[8px] tracking-[0.5em] uppercase italic">
            {dict.auth.secureFooter}
          </p>
        </div>
      </div>
    </div>
  );
}
