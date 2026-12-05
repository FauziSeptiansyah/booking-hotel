"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useParams, useRouter, notFound } from "next/navigation";
import { Camera, Save, ArrowLeft, ShieldCheck, Loader2, KeyRound } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";
import { useAuth } from "@/src/providers/AuthProvider";
import { updateProfile, changePassword } from "@/src/features/account/api/account.api";

export default function EditProfilePage() {
  const params = useParams<{ id: string }>();
  const id = params?.id;
  const router = useRouter();
  const { user, isAuthenticated, isLoading: isAuthLoading, setUser } = useAuth();

  useEffect(() => {
    if (isAuthLoading) return;
    if (!isAuthenticated) {
      router.replace(`/login?redirect=/account/${id ?? ""}`);
      return;
    }
    // Hanya boleh mengedit akun sendiri.
    if (user && id && user.id !== id) {
      router.replace(`/account/${user.id}`);
    }
  }, [isAuthLoading, isAuthenticated, user, id, router]);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [passwordError, setPasswordError] = useState<string | null>(null);

  const previewUrl = useMemo(
    () => (selectedFile ? URL.createObjectURL(selectedFile) : null),
    [selectedFile],
  );

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  if (!id || (!isAuthLoading && isAuthenticated && !user)) {
    notFound();
  }

  if (isAuthLoading || !isAuthenticated || !user) {
    return (
      <main className="min-h-screen bg-[#050505] flex items-center justify-center text-white">
        <p className="font-serif italic text-xl text-slate-600 flex items-center gap-3">
          <Loader2 className="animate-spin" size={18} /> Loading identity...
        </p>
      </main>
    );
  }

  const nameParts = user.name.split(" ");
  const firstName = nameParts[0] || "";
  const lastName = nameParts.slice(1).join(" ") || "";
  const displayImage = previewUrl ?? user.profileImage ?? undefined;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const firstNameInput = String(formData.get("firstName") ?? "").trim();
    const lastNameInput = String(formData.get("lastName") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();

    setIsSaving(true);
    try {
      const updated = await updateProfile(user.id, {
        name: [firstNameInput, lastNameInput].filter(Boolean).join(" ") || user.name,
        email: email || user.email,
        phone: phone || null,
        profileImage: previewUrl ?? user.profileImage,
      });
      setUser(updated);
      toast.success("Identitas Anda berhasil diperbarui.");
      router.push("/account");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Gagal menyimpan perubahan.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setPasswordError(null);
    const formData = new FormData(e.currentTarget);
    const currentPassword = String(formData.get("currentPassword") ?? "");
    const newPassword = String(formData.get("newPassword") ?? "");
    const confirmPassword = String(formData.get("confirmPassword") ?? "");

    if (newPassword.length < 8) {
      setPasswordError("Password baru minimal 8 karakter.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError("Konfirmasi password tidak cocok.");
      return;
    }

    setIsChangingPassword(true);
    try {
      await changePassword(user.id, currentPassword, newPassword);
      toast.success("Password berhasil diperbarui.");
      e.currentTarget.reset();
    } catch (error) {
      setPasswordError(error instanceof Error ? error.message : "Gagal mengganti password.");
    } finally {
      setIsChangingPassword(false);
    }
  };

  return (
    <main className="min-h-screen grid lg:grid-cols-2 bg-[#050505] overflow-hidden selection:bg-amber-500/30 font-sans">
      <input
        type="file"
        accept="image/png, image/jpeg"
        ref={fileInputRef}
        className="hidden"
        onChange={(e) => {
          if (e.target.files && e.target.files[0]) {
            setSelectedFile(e.target.files[0]);
          }
        }}
      />

      {/* --- LEFT SIDE: ARTISTIC PREVIEW --- */}
      <div className="hidden lg:block relative overflow-hidden border-r border-white/5">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-amber-500/[0.03] blur-[120px] rounded-full" />
        <div className="absolute inset-0 bg-black/60 z-10" />

        <img
          src={displayImage}
          className="absolute inset-0 w-full h-full object-cover grayscale opacity-30 scale-110"
          alt="Identity Background"
        />

        <div className="absolute inset-0 z-20 p-20 pt-32 flex flex-col justify-between">
          <Link href="/account" className="group inline-flex items-center gap-4 text-[9px] font-bold uppercase tracking-[0.5em] text-slate-500 hover:text-amber-500 transition-all">
            <ArrowLeft size={14} className="group-hover:-translate-x-2 transition-transform" />
            Return to Dashboard Account
          </Link>

          <div className="space-y-12">
            <div className="relative inline-block">
              <div className="w-64 h-80 overflow-hidden border border-white/10 relative bg-zinc-900 shadow-2xl">
                <img src={displayImage} className="w-full h-full object-cover grayscale opacity-80" alt="Main Profile Preview" />
              </div>

              <div className="mt-6 flex flex-col items-start gap-4">
                <button type="button" onClick={() => fileInputRef.current?.click()} className="flex items-center gap-3 group">
                  <div className="p-3 border border-white/10 group-hover:border-amber-500 transition-colors">
                    <Camera className="text-slate-500 group-hover:text-amber-500 transition-colors" size={16} />
                  </div>
                  <div className="text-left">
                    <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-white">Update Portrait</p>
                    <p className="text-[8px] uppercase tracking-[0.2em] text-slate-600">Max size 2MB — JPG, PNG</p>
                  </div>
                </button>
              </div>

              <div className="absolute -bottom-16 -right-24 text-[12vw] font-serif italic text-white/[0.03] leading-none select-none pointer-events-none">
                Self.
              </div>
            </div>

            <div className="space-y-4 relative z-10 pt-8">
              <h2 className="text-6xl font-serif text-white tracking-tighter leading-tight">
                {firstName} <span className="italic text-slate-800">{lastName}.</span>
              </h2>
              <p className="text-slate-500 text-[9px] uppercase tracking-[0.5em] leading-relaxed max-w-xs font-bold">
                Member since {new Date(user.createdAt).getFullYear()} — Refinement in Progress
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* --- RIGHT SIDE: THE FORM --- */}
      <div className="flex items-center justify-center p-8 md:p-24 bg-[#080808] relative">
        <Link href="/account" className="lg:hidden absolute top-8 left-8 text-slate-500">
          <ArrowLeft size={20} />
        </Link>

        <div className="w-full max-w-md space-y-16">
          <div className="space-y-4">
            <span className="text-amber-500 font-bold tracking-[0.8em] uppercase text-[9px]">Profile Settings</span>
            <h1 className="text-5xl md:text-6xl font-serif text-white tracking-tighter leading-none">
              Update <br /> <span className="italic text-slate-800 font-light text-6xl">Identity.</span>
            </h1>
          </div>

          <form className="space-y-10" onSubmit={handleSubmit}>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-3 group">
                <label className="text-[9px] font-bold uppercase tracking-[0.3em] text-slate-600 group-focus-within:text-amber-500 transition-colors">First Name</label>
                <input
                  name="firstName"
                  type="text"
                  defaultValue={firstName}
                  className="w-full bg-transparent border-b border-white/5 py-3 text-sm text-white focus:outline-none focus:border-amber-500 transition-all font-serif italic tracking-wide"
                />
              </div>
              <div className="space-y-3 group">
                <label className="text-[9px] font-bold uppercase tracking-[0.3em] text-slate-600 group-focus-within:text-amber-500 transition-colors">Last Name</label>
                <input
                  name="lastName"
                  type="text"
                  defaultValue={lastName}
                  className="w-full bg-transparent border-b border-white/5 py-3 text-sm text-white focus:outline-none focus:border-amber-500 transition-all font-serif italic tracking-wide"
                />
              </div>
            </div>

            <div className="space-y-3 group">
              <label className="text-[9px] font-bold uppercase tracking-[0.3em] text-slate-600 group-focus-within:text-amber-500 transition-colors">Email Address</label>
              <input
                name="email"
                type="email"
                defaultValue={user.email}
                className="w-full bg-transparent border-b border-white/5 py-3 text-sm text-white focus:outline-none focus:border-amber-500 transition-all font-serif italic tracking-wide"
              />
            </div>

            <div className="space-y-3 group">
              <label className="text-[9px] font-bold uppercase tracking-[0.3em] text-slate-600 group-focus-within:text-amber-500 transition-colors">Mobile Number</label>
              <input
                name="phone"
                type="tel"
                defaultValue={user.phone ?? ""}
                placeholder="+62"
                className="w-full bg-transparent border-b border-white/5 py-3 text-sm text-white focus:outline-none focus:border-amber-500 transition-all font-serif italic tracking-wide"
              />
            </div>

            <div className="pt-10 space-y-4">
              <button
                type="submit"
                disabled={isSaving}
                className="w-full py-6 bg-white text-black text-[10px] font-bold uppercase tracking-[0.5em] hover:bg-amber-600 hover:text-white transition-all duration-700 flex items-center justify-center gap-4 group disabled:opacity-60"
              >
                {isSaving ? <Loader2 className="animate-spin" size={16} /> : (
                  <>
                    Commit Changes
                    <Save size={14} className="group-hover:scale-110 transition-transform" />
                  </>
                )}
              </button>

              <Link
                href="/account"
                className="w-full py-6 border border-white/5 text-slate-500 text-[10px] font-bold uppercase tracking-[0.5em] hover:border-red-500/20 hover:text-red-500 transition-all flex items-center justify-center"
              >
                Discard Changes
              </Link>
            </div>
          </form>

          <div className="pt-4 border-t border-white/5 space-y-8">
            <div className="flex items-center gap-3 pt-10">
              <KeyRound size={14} className="text-amber-500" />
              <span className="text-amber-500 font-bold tracking-[0.4em] uppercase text-[9px]">Security</span>
            </div>
            <h2 className="text-3xl font-serif text-white tracking-tighter leading-none">
              Change <span className="italic text-slate-800 font-light">Password.</span>
            </h2>

            <form className="space-y-8" onSubmit={handleChangePassword}>
              <div className="space-y-3 group">
                <label className="text-[9px] font-bold uppercase tracking-[0.3em] text-slate-600 group-focus-within:text-amber-500 transition-colors">Current Password</label>
                <input
                  name="currentPassword"
                  type="password"
                  required
                  className="w-full bg-transparent border-b border-white/5 py-3 text-sm text-white focus:outline-none focus:border-amber-500 transition-all font-serif italic tracking-wide"
                />
              </div>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-3 group">
                  <label className="text-[9px] font-bold uppercase tracking-[0.3em] text-slate-600 group-focus-within:text-amber-500 transition-colors">New Password</label>
                  <input
                    name="newPassword"
                    type="password"
                    required
                    minLength={8}
                    className="w-full bg-transparent border-b border-white/5 py-3 text-sm text-white focus:outline-none focus:border-amber-500 transition-all font-serif italic tracking-wide"
                  />
                </div>
                <div className="space-y-3 group">
                  <label className="text-[9px] font-bold uppercase tracking-[0.3em] text-slate-600 group-focus-within:text-amber-500 transition-colors">Confirm New Password</label>
                  <input
                    name="confirmPassword"
                    type="password"
                    required
                    minLength={8}
                    className="w-full bg-transparent border-b border-white/5 py-3 text-sm text-white focus:outline-none focus:border-amber-500 transition-all font-serif italic tracking-wide"
                  />
                </div>
              </div>

              {passwordError && (
                <p className="text-[10px] uppercase tracking-widest text-red-500 font-bold">{passwordError}</p>
              )}

              <button
                type="submit"
                disabled={isChangingPassword}
                className="w-full py-6 border border-white/10 text-white text-[10px] font-bold uppercase tracking-[0.5em] hover:border-amber-500 hover:text-amber-500 transition-all flex items-center justify-center gap-4 group disabled:opacity-60"
              >
                {isChangingPassword ? <Loader2 className="animate-spin" size={16} /> : (
                  <>
                    Update Password
                    <KeyRound size={14} className="group-hover:scale-110 transition-transform" />
                  </>
                )}
              </button>
            </form>
          </div>

          <div className="flex items-center justify-center gap-3 opacity-30 pt-4">
            <ShieldCheck size={14} className="text-amber-500" />
            <p className="text-[8px] tracking-[0.4em] uppercase font-bold text-white">Secured by L&apos;Éclat Vault</p>
          </div>
        </div>
      </div>
    </main>
  );
}
