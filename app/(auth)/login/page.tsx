"use client";
import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, Eye, EyeOff, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/src/providers/AuthProvider";
import { useLanguage } from "@/src/context/LanguageContext";

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginForm />
    </Suspense>
  );
}

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login } = useAuth();
  const { dict } = useLanguage();
  const t = dict.auth.login;

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      await login(email, password);
      toast.success("Selamat datang kembali.");
      const redirectTo = searchParams.get("redirect") || "/account";
      router.push(redirectTo);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal masuk. Coba lagi.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="space-y-10" onSubmit={handleSubmit}>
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

      <div className="space-y-3 group">
        <div className="flex justify-between items-center">
          <label className="text-[9px] font-bold uppercase tracking-[0.3em] text-slate-600 group-focus-within:text-amber-500 transition-colors">
            {t.password}
          </label>
          <Link
            href="/forgot-password"
            className="text-[9px] font-bold uppercase tracking-[0.3em] text-slate-600 hover:text-amber-500 transition-colors"
          >
            {t.forgot}
          </Link>
        </div>

        <div className="relative flex items-center">
          <input
            type={showPassword ? "text" : "password"}
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-transparent border-b border-white/5 py-3 pr-10 text-white focus:outline-none focus:border-amber-500 transition-all font-serif italic tracking-wide text-sm"
            placeholder="••••••••"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-0 text-slate-700 hover:text-amber-500 transition-colors focus:outline-none"
          >
            {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
          </button>
        </div>
      </div>

      {error && (
        <p className="text-[10px] uppercase tracking-widest text-red-500 font-bold">{error}</p>
      )}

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
          {t.newResident}{" "}
          <Link href="/regist" className="text-white hover:text-amber-500 transition-all font-bold border-b border-white/10 hover:border-amber-500 pb-1">
            {t.createAccount}
          </Link>
        </p>

        <p className="text-center text-slate-700 text-[8px] tracking-[0.2em] uppercase italic">
          Demo: fauzi@leclat.com / Password123!
        </p>
      </div>
    </form>
  );
}
