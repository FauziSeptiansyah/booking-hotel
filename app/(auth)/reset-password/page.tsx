"use client";
import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Eye, EyeOff, Loader2, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { resetPassword } from "@/src/features/account/api/account.api";
import { useLanguage } from "@/src/context/LanguageContext";

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={null}>
      <ResetPasswordForm />
    </Suspense>
  );
}

function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token") ?? "";
  const { dict } = useLanguage();
  const t = dict.auth.resetPassword;

  const [showPassword, setShowPassword] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!token) {
    return (
      <div className="space-y-8 text-center">
        <p className="text-slate-400 text-sm font-serif italic">{t.invalidToken}</p>
        <Link href="/forgot-password" className="text-amber-500 text-[10px] font-bold uppercase tracking-[0.4em] border-b border-amber-500/30 pb-1">
          {t.requestNew}
        </Link>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (newPassword.length < 8) {
      setError("Password minimal 8 karakter.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("Konfirmasi password tidak cocok.");
      return;
    }

    setIsSubmitting(true);
    try {
      await resetPassword(token, newPassword);
      toast.success("Password berhasil direset. Silakan masuk kembali.");
      router.push("/login");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal reset password.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="space-y-10" onSubmit={handleSubmit}>
      <p className="text-slate-500 text-sm font-serif italic leading-relaxed">{t.description}</p>

      <div className="space-y-3 group">
        <label className="text-[9px] font-bold uppercase tracking-[0.3em] text-slate-600 group-focus-within:text-amber-500 transition-colors">
          {t.newPassword}
        </label>
        <div className="relative flex items-center">
          <input
            type={showPassword ? "text" : "password"}
            required
            minLength={8}
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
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

      <div className="space-y-3 group">
        <label className="text-[9px] font-bold uppercase tracking-[0.3em] text-slate-600 group-focus-within:text-amber-500 transition-colors">
          {t.confirmPassword}
        </label>
        <input
          type={showPassword ? "text" : "password"}
          required
          minLength={8}
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          className="w-full bg-transparent border-b border-white/5 py-3 text-white focus:outline-none focus:border-amber-500 transition-all font-serif italic tracking-wide text-sm"
          placeholder="••••••••"
        />
      </div>

      {error && <p className="text-[10px] uppercase tracking-widest text-red-500 font-bold">{error}</p>}

      <div className="pt-6 space-y-6">
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-6 bg-white text-black text-[10px] font-bold uppercase tracking-[0.5em] hover:bg-amber-600 hover:text-white transition-all duration-700 flex items-center justify-center gap-4 group disabled:opacity-60"
        >
          {isSubmitting ? <Loader2 className="animate-spin" size={14} /> : (
            <>
              {t.submit} <ShieldCheck size={14} />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
