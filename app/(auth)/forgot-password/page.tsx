"use client";
import React, { useState } from "react";
import Link from "next/link";
import { MailCheck, Loader2, ArrowRight } from "lucide-react";
import { requestPasswordReset } from "@/src/features/account/api/account.api";
import { useLanguage } from "@/src/context/LanguageContext";

export default function ForgotPasswordPage() {
  const { dict } = useLanguage();
  const t = dict.auth.forgotPassword;

  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  // Frontend mock only: there is no real email server here, so the "sent"
  // link is shown on-screen for testing instead of being emailed — see
  // src/features/auth/api/auth.api.ts's requestPasswordReset doc comment.
  // The real backend (auth-service) instead mock-sends it server-side.
  const [devResetLink, setDevResetLink] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const { resetLink } = await requestPasswordReset(email);
      setDevResetLink(resetLink);
      setSent(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (sent) {
    return (
      <div className="space-y-10 text-center">
        <MailCheck className="mx-auto text-amber-500" size={32} />
        <p className="text-slate-400 text-sm font-serif italic leading-relaxed">
          {t.sentPrefix} <span className="text-white">{email}</span> {t.sentSuffix}
        </p>

        {devResetLink && (
          <div className="p-6 border border-amber-500/20 bg-amber-500/[0.03] text-left space-y-3">
            <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-amber-500">{t.demoModeTitle}</p>
            <p className="text-[10px] text-slate-500 uppercase tracking-widest">{t.demoModeBody}</p>
            <Link
              href={devResetLink}
              className="block text-amber-400 text-sm font-serif italic underline break-all"
            >
              {devResetLink}
            </Link>
          </div>
        )}

        <Link
          href="/login"
          className="inline-flex items-center gap-3 text-[9px] font-bold uppercase tracking-[0.4em] text-slate-500 hover:text-amber-500 transition-all"
        >
          {t.backToSignIn} <ArrowRight size={14} />
        </Link>
      </div>
    );
  }

  return (
    <form className="space-y-10" onSubmit={handleSubmit}>
      <p className="text-slate-500 text-sm font-serif italic leading-relaxed">{t.description}</p>

      <div className="space-y-3 group">
        <label className="text-[9px] font-bold uppercase tracking-[0.3em] text-slate-600 group-focus-within:text-amber-500 transition-colors">
          {t.email}
        </label>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full bg-transparent border-b border-white/5 py-3 text-white focus:outline-none focus:border-amber-500 transition-all font-serif italic tracking-wide text-sm"
          placeholder="identity@leclat.com"
        />
      </div>

      <div className="pt-6 space-y-6">
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-6 bg-white text-black text-[10px] font-bold uppercase tracking-[0.5em] hover:bg-amber-600 hover:text-white transition-all duration-700 flex items-center justify-center gap-4 group disabled:opacity-60"
        >
          {isSubmitting ? (
            <Loader2 className="animate-spin" size={14} />
          ) : (
            <>
              {t.submit} <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform" />
            </>
          )}
        </button>

        <p className="text-center text-slate-500 text-[9px] tracking-[0.3em] uppercase">
          {t.remembered}{" "}
          <Link href="/login" className="text-white hover:text-amber-500 transition-all font-bold border-b border-white/10 hover:border-amber-500 pb-1">
            {t.signIn}
          </Link>
        </p>
      </div>
    </form>
  );
}
