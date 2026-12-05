"use client";
import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Shield, Eye, EyeOff, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/src/providers/AuthProvider";
import { useLanguage } from "@/src/context/LanguageContext";

export default function RegistPage() {
  const router = useRouter();
  const { register } = useAuth();
  const { dict } = useLanguage();
  const t = dict.auth.register;

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (password !== confirmPassword) {
      setError("Password dan Re-Password tidak sama.");
      return;
    }
    if (password.length < 6) {
      setError("Password minimal 6 karakter.");
      return;
    }

    setIsSubmitting(true);
    try {
      await register(`${firstName} ${lastName}`.trim(), email, password);
      toast.success("Akun berhasil dibuat. Selamat bergabung.");
      router.push("/account");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal mendaftar. Coba lagi.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="space-y-10" onSubmit={handleSubmit}>
      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-3 group">
          <label className="text-[9px] font-bold uppercase tracking-[0.3em] text-slate-600 group-focus-within:text-amber-500 transition-colors">{t.firstName}</label>
          <input
            type="text"
            required
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            className="w-full bg-transparent border-b border-white/5 py-3 text-white focus:outline-none focus:border-amber-500 transition-all font-serif italic text-sm"
          />
        </div>
        <div className="space-y-3 group">
          <label className="text-[9px] font-bold uppercase tracking-[0.3em] text-slate-600 group-focus-within:text-amber-500 transition-colors">{t.lastName}</label>
          <input
            type="text"
            required
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            className="w-full bg-transparent border-b border-white/5 py-3 text-white focus:outline-none focus:border-amber-500 transition-all font-serif italic text-sm"
          />
        </div>
      </div>

      <div className="space-y-3 group">
        <label className="text-[9px] font-bold uppercase tracking-[0.3em] text-slate-600 group-focus-within:text-amber-500 transition-colors">{t.email}</label>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full bg-transparent border-b border-white/5 py-3 text-white focus:outline-none focus:border-amber-500 transition-all font-serif italic text-sm"
        />
      </div>

      {/* FIELD: PASSWORD */}
      <div className="space-y-3 group">
        <div className="flex justify-between items-center">
          <label className="text-[9px] font-bold uppercase tracking-[0.3em] text-slate-600 group-focus-within:text-amber-500 transition-colors">
            {t.password}
          </label>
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

      {/* FIELD: RE-PASSWORD */}
      <div className="space-y-3 group">
        <div className="flex justify-between items-center">
          <label className="text-[9px] font-bold uppercase tracking-[0.3em] text-slate-600 group-focus-within:text-amber-500 transition-colors">
            {t.confirmPassword}
          </label>
        </div>

        <div className="relative flex items-center">
          <input
            type={showConfirmPassword ? "text" : "password"}
            required
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="w-full bg-transparent border-b border-white/5 py-3 pr-10 text-white focus:outline-none focus:border-amber-500 transition-all font-serif italic tracking-wide text-sm"
            placeholder="••••••••"
          />
          <button
            type="button"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="absolute right-0 text-slate-700 hover:text-amber-500 transition-colors focus:outline-none"
          >
            {showConfirmPassword ? <EyeOff size={14} /> : <Eye size={14} />}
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
          className="w-full py-6 bg-white text-black text-[10px] font-bold uppercase tracking-[0.5em] hover:bg-amber-600 hover:text-white transition-all duration-700 flex items-center justify-center gap-4 group border-none disabled:opacity-60"
        >
          {isSubmitting ? <Loader2 className="animate-spin" size={14} /> : (
            <>
              {t.submit} <Shield size={14} />
            </>
          )}
        </button>

        <p className="text-center text-slate-500 text-[9px] tracking-[0.3em] uppercase">
          {t.alreadyMember}{" "}
          <Link href="/login" className="text-white hover:text-amber-500 transition-all font-bold border-b border-white/10 hover:border-amber-500 pb-1">
            {t.signIn}
          </Link>
        </p>
      </div>
    </form>
  );
}
