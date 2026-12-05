"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import {
  ChevronRight,
  ArrowLeft,
  CreditCard,
  Wallet,
  Banknote,
  Calendar,
  ShieldCheck,
  Check,
  Loader2,
  TicketPercent,
  X,
} from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { useAuth } from "@/src/providers/AuthProvider";
import { getRoomBySlug, getRooms } from "@/src/features/rooms/api/rooms.api";
import { createBooking } from "@/src/features/booking/api/booking.api";
import { validateVoucher } from "@/src/features/voucher/api/voucher.api";
import { formatIDRCurrency } from "@/src/lib/currency.helper";
import { useLanguage } from "@/src/context/LanguageContext";
import { pickLocale } from "@/src/lib/locale.helper";
import type { Room, VoucherValidationResult } from "@/src/types";

const PAYMENT_METHODS = [
  { id: "credit-card", label: "Credit Card", icon: CreditCard },
  { id: "bank-transfer", label: "Bank Transfer", icon: Banknote },
  { id: "digital-wallet", label: "Digital Wallet", icon: Wallet },
];

function todayPlus(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().slice(0, 10);
}

function diffInNights(checkIn: string, checkOut: string): number {
  const start = new Date(checkIn);
  const end = new Date(checkOut);
  const diffDays = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  return diffDays > 0 ? diffDays : 1;
}

export default function BookingPageWrapper() {
  return (
    <Suspense fallback={null}>
      <MultiStepBooking />
    </Suspense>
  );
}

function MultiStepBooking() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, isAuthenticated, isLoading: isAuthLoading } = useAuth();
  const { lang } = useLanguage();

  const roomSlug = searchParams.get("room");

  const [step, setStep] = useState(1);
  const [room, setRoom] = useState<Room | null | undefined>(undefined);
  const [dates, setDates] = useState({
    checkIn: searchParams.get("checkIn") || todayPlus(7),
    checkOut: searchParams.get("checkOut") || todayPlus(9),
  });
  const [guest, setGuest] = useState({ name: "", email: "", phone: "" });
  const [paymentMethod, setPaymentMethod] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [voucherInput, setVoucherInput] = useState("");
  const [voucherResult, setVoucherResult] = useState<VoucherValidationResult | null>(null);
  const [isValidatingVoucher, setIsValidatingVoucher] = useState(false);

  const nights = useMemo(() => diffInNights(dates.checkIn, dates.checkOut), [dates]);
  const subtotal = room ? room.price * nights : 0;
  const discount = voucherResult?.valid ? voucherResult.discountAmount : 0;
  const total = subtotal - discount;
  const steps = ["Schedule", "Guest Info", "Payment", "Review"];

  const handleApplyVoucher = async () => {
    if (!voucherInput.trim() || !room) return;
    setIsValidatingVoucher(true);
    try {
      const result = await validateVoucher(voucherInput, subtotal);
      setVoucherResult(result);
      if (!result.valid) toast.error(result.message);
      else toast.success(result.message);
    } finally {
      setIsValidatingVoucher(false);
    }
  };

  const handleRemoveVoucher = () => {
    setVoucherResult(null);
    setVoucherInput("");
  };

  // Redirect ke login kalau belum autentikasi — booking di-attach ke akun resident.
  useEffect(() => {
    if (isAuthLoading) return;
    if (!isAuthenticated) {
      const currentUrl = `/booking${searchParams.toString() ? `?${searchParams.toString()}` : ""}`;
      router.replace(`/login?redirect=${encodeURIComponent(currentUrl)}`);
    }
  }, [isAuthLoading, isAuthenticated, router, searchParams]);

  useEffect(() => {
    if (roomSlug) {
      getRoomBySlug(roomSlug).then((found) => setRoom(found ?? null));
    } else {
      getRooms().then((rooms) => {
        const mostBooked = rooms.reduce((prev, current) =>
          prev.totalBookings > current.totalBookings ? prev : current,
        );
        setRoom(mostBooked ?? null);
      });
    }
  }, [roomSlug]);

  // Prefill data tamu dari akun yang login — dihitung saat render (bukan di efek)
  // supaya tidak memicu render effect ganda, hanya sekali saat user pertama tersedia.
  const [prefilledForUserId, setPrefilledForUserId] = useState<string | null>(null);
  if (user && user.id !== prefilledForUserId) {
    setPrefilledForUserId(user.id);
    setGuest({ name: user.name, email: user.email, phone: "" });
  }

  const handleConfirm = async () => {
    if (!room || !user) return;
    if (!guest.name.trim() || !guest.email.trim() || !guest.phone.trim()) {
      toast.error("Lengkapi data tamu terlebih dahulu.");
      setStep(2);
      return;
    }
    if (!paymentMethod) {
      toast.error("Pilih metode pembayaran terlebih dahulu.");
      setStep(3);
      return;
    }

    setIsSubmitting(true);
    try {
      const booking = await createBooking({
        userId: user.id,
        roomId: room.id,
        checkIn: dates.checkIn,
        checkOut: dates.checkOut,
        guestCount: 1,
        totalPrice: total,
        guestName: guest.name,
        guestEmail: guest.email,
        guestPhone: guest.phone,
        paymentMethod,
        ...(voucherResult?.valid
          ? {
              voucherCode: voucherInput.trim().toUpperCase(),
              subtotalBeforeDiscount: subtotal,
              discountAmount: discount,
            }
          : {}),
      });
      toast.success("Reservasi berhasil dikonfirmasi.");
      router.push(`/booking/success/${booking.id}`);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Gagal membuat reservasi.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isAuthLoading || !isAuthenticated || room === undefined) {
    return (
      <main className="bg-[#050505] min-h-screen flex items-center justify-center text-white">
        <p className="font-serif italic text-xl text-slate-600 flex items-center gap-3">
          <Loader2 className="animate-spin" size={18} /> Preparing your reservation...
        </p>
      </main>
    );
  }

  if (room === null) {
    return (
      <main className="bg-[#050505] min-h-screen flex flex-col items-center justify-center text-white gap-6">
        <p className="font-serif italic text-2xl text-slate-500">Sanctuary not found.</p>
        <Link href="/rooms" className="text-amber-500 text-[10px] font-bold uppercase tracking-[0.4em] border-b border-amber-500/30 pb-1">
          Back to Collection
        </Link>
      </main>
    );
  }

  return (
    <main className="bg-[#050505] min-h-screen text-white selection:bg-amber-500/30 overflow-x-hidden">
      {/* --- 01. AMBIENT LAYER --- */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[10%] right-[-5%] w-[40%] h-[40%] bg-amber-500/[0.03] blur-[150px] rounded-full" />
      </div>

      <section className="relative z-10 pt-44 pb-32 px-6 md:px-12 max-w-[1600px] mx-auto">
        {/* --- 02. INTEGRATED NAV --- */}
        <div className="mb-16">
          <Link href="/rooms" className="group inline-flex items-center gap-4 text-[9px] font-bold uppercase tracking-[0.5em] text-slate-500 hover:text-amber-500 transition-all">
            <ArrowLeft size={14} className="group-hover:-translate-x-2 transition-transform" />
            Back to Collection
          </Link>
        </div>

        {/* --- 03. HEADER & PROGRESS --- */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-12 border-b border-white/5 pb-16">
          <div className="max-w-2xl">
            <span className="text-amber-500 font-bold tracking-[1em] uppercase text-[9px] block mb-4">Reservation Flow</span>
            <h1 className="text-6xl md:text-8xl font-serif leading-[0.8] tracking-tighter">
              Secure <br /> <span className="italic text-slate-800">Your Stay.</span>
            </h1>
          </div>

          <div className="flex gap-8 md:gap-12 overflow-x-auto w-full md:w-auto pb-4 md:pb-0">
            {steps.map((name, i) => (
              <div key={i} className="flex flex-col gap-3 min-w-[100px]">
                <span className={`text-[8px] font-bold uppercase tracking-[0.3em] whitespace-nowrap ${step >= i + 1 ? "text-amber-500" : "text-slate-700"}`}>
                  0{i + 1} — {name}
                </span>
                <div className={`h-[1px] w-full transition-all duration-1000 ${step >= i + 1 ? "bg-amber-500" : "bg-white/5"}`} />
              </div>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-24">
          {/* --- 04. LEFT: THE FORM STEPS --- */}
          <div className="lg:col-span-7 min-h-[500px]">
            {/* STEP 1: PILIH TANGGAL */}
            {step === 1 && (
              <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
                <h2 className="text-3xl font-serif italic text-slate-400">Select Timeline</h2>
                <div className="grid md:grid-cols-2 gap-10">
                  <div className="group relative">
                    <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-4 block">Arrival Date</label>
                    <input
                      type="date"
                      value={dates.checkIn}
                      min={todayPlus(0)}
                      onChange={(e) => setDates({ ...dates, checkIn: e.target.value })}
                      className="w-full bg-white/[0.02] border border-white/5 p-6 font-serif text-xl outline-none focus:border-amber-500/50 transition-all [color-scheme:dark]"
                    />
                  </div>
                  <div className="group relative">
                    <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-4 block">Departure Date</label>
                    <input
                      type="date"
                      value={dates.checkOut}
                      min={dates.checkIn}
                      onChange={(e) => setDates({ ...dates, checkOut: e.target.value })}
                      className="w-full bg-white/[0.02] border border-white/5 p-6 font-serif text-xl outline-none focus:border-amber-500/50 transition-all [color-scheme:dark]"
                    />
                  </div>
                </div>
                <div className="p-8 border border-white/5 bg-white/[0.01] flex items-center gap-6">
                  <Calendar className="text-amber-500" size={20} />
                  <p className="text-sm font-serif italic text-slate-500">
                    Your current selection is for <span className="text-white">{nights} Nights</span> of absolute sanctuary.
                  </p>
                </div>
              </div>
            )}

            {/* STEP 2: ISI DATA TAMU */}
            {step === 2 && (
              <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
                <h2 className="text-3xl font-serif italic text-slate-400">Guest Identity</h2>
                <div className="space-y-10">
                  <div className="group">
                    <label className="text-[10px] uppercase tracking-widest text-slate-700 font-bold group-focus-within:text-amber-500 transition-colors">Full Name</label>
                    <input
                      type="text"
                      value={guest.name}
                      onChange={(e) => setGuest({ ...guest, name: e.target.value })}
                      placeholder="LEGAL NAME PER PASSPORT"
                      className="w-full bg-transparent border-b border-white/10 py-4 font-serif text-2xl outline-none focus:border-amber-500 transition-all"
                    />
                  </div>
                  <div className="grid md:grid-cols-2 gap-10">
                    <div className="group">
                      <label className="text-[10px] uppercase tracking-widest text-slate-700 font-bold group-focus-within:text-amber-500 transition-colors">Digital Mail</label>
                      <input
                        type="email"
                        value={guest.email}
                        onChange={(e) => setGuest({ ...guest, email: e.target.value })}
                        placeholder="ADDRESS@DOMAIN.COM"
                        className="w-full bg-transparent border-b border-white/10 py-4 font-serif text-xl outline-none focus:border-amber-500 transition-all"
                      />
                    </div>
                    <div className="group">
                      <label className="text-[10px] uppercase tracking-widest text-slate-700 font-bold group-focus-within:text-amber-500 transition-colors">Phone</label>
                      <input
                        type="tel"
                        value={guest.phone}
                        onChange={(e) => setGuest({ ...guest, phone: e.target.value })}
                        placeholder="+62"
                        className="w-full bg-transparent border-b border-white/10 py-4 font-serif text-xl outline-none focus:border-amber-500 transition-all"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 3: METODE PEMBAYARAN */}
            {step === 3 && (
              <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
                <h2 className="text-3xl font-serif italic text-slate-400">Payment Channel</h2>
                <div className="grid gap-6">
                  {PAYMENT_METHODS.map((m) => {
                    const Icon = m.icon;
                    const isSelected = paymentMethod === m.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setPaymentMethod(m.id)}
                        className={`group flex items-center justify-between p-8 border bg-white/[0.01] transition-all text-left ${
                          isSelected ? "border-amber-500/60 bg-amber-500/[0.03]" : "border-white/5 hover:border-amber-500/50"
                        }`}
                      >
                        <span className="flex items-center gap-6">
                          <Icon size={18} className={isSelected ? "text-amber-500" : "text-slate-600"} />
                          <span className="font-serif text-xl italic">{m.label}</span>
                        </span>
                        {isSelected ? (
                          <Check size={18} className="text-amber-500" />
                        ) : (
                          <ChevronRight size={18} className="text-slate-800 group-hover:text-amber-500 transition-colors" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 4: REVIEW */}
            {step === 4 && (
              <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
                <h2 className="text-3xl font-serif italic text-slate-400">Final Verification</h2>
                <div className="space-y-6">
                  <div className="p-8 border border-white/5 bg-white/[0.01] space-y-4">
                    <div className="flex justify-between text-[10px] uppercase tracking-widest text-slate-500">
                      <span>Guest</span>
                      <span className="text-white font-serif italic">{guest.name || "—"}</span>
                    </div>
                    <div className="flex justify-between text-[10px] uppercase tracking-widest text-slate-500">
                      <span>Contact</span>
                      <span className="text-white font-serif italic">{guest.email || "—"}</span>
                    </div>
                    <div className="flex justify-between text-[10px] uppercase tracking-widest text-slate-500">
                      <span>Payment Method</span>
                      <span className="text-white font-serif italic">
                        {PAYMENT_METHODS.find((m) => m.id === paymentMethod)?.label ?? "—"}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-start gap-6 p-8 bg-amber-500/[0.03] border border-amber-500/20">
                    <ShieldCheck className="text-amber-500 shrink-0" size={24} />
                    <p className="text-sm text-slate-400 leading-relaxed italic">
                      By confirming, you acknowledge that this reservation is private and non-refundable. Your butler will contact you within 12 hours for specialized arrangements.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* NAVIGATION BUTTONS */}
            <div className="mt-20 flex items-center gap-12">
              {step > 1 && (
                <button
                  onClick={() => setStep((s) => s - 1)}
                  disabled={isSubmitting}
                  className="group flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.4em] text-slate-500 hover:text-white transition-all disabled:opacity-40"
                >
                  <ArrowLeft size={16} className="group-hover:-translate-x-2 transition-transform" /> Back
                </button>
              )}
              <button
                onClick={() => (step < 4 ? setStep((s) => s + 1) : handleConfirm())}
                disabled={isSubmitting}
                className="flex-1 py-8 bg-white text-black font-bold text-[10px] uppercase tracking-[0.6em] hover:bg-amber-600 hover:text-white transition-all duration-500 flex items-center justify-center gap-4 group disabled:opacity-60"
              >
                {isSubmitting ? (
                  <Loader2 className="animate-spin" size={16} />
                ) : (
                  <>
                    {step === 4 ? "Confirm & Pay" : "Continue"}
                    <ChevronRight size={16} className="group-hover:translate-x-2 transition-transform" />
                  </>
                )}
              </button>
            </div>
          </div>

          {/* --- 05. RIGHT: SUMMARY (The Invitation) --- */}
          <div className="lg:col-span-5">
            <div className="sticky top-32 space-y-10 bg-white/[0.02] border border-white/5 p-12 backdrop-blur-3xl">
              <div className="space-y-6">
                <div className="aspect-[16/9] overflow-hidden grayscale opacity-50">
                  <img src={room.gallery[0].url} className="w-full h-full object-cover" alt={pickLocale(lang, room.gallery[0].altId, room.gallery[0].altEn)} />
                </div>
                <div>
                  <p className="text-amber-500 text-[8px] font-bold uppercase tracking-widest mb-2">Selected Suite</p>
                  <h3 className="text-3xl font-serif tracking-tighter">{pickLocale(lang, room.nameId, room.nameEn)}</h3>
                </div>
              </div>

              <div className="space-y-4 pt-10 border-t border-white/5">
                <div className="flex justify-between text-[10px] uppercase tracking-widest text-slate-500">
                  <span>Rate per Night</span>
                  <span className="text-white font-serif italic">IDR {(room.price / 1000000).toFixed(2)}M</span>
                </div>
                <div className="flex justify-between text-[10px] uppercase tracking-widest text-slate-500">
                  <span>Duration</span>
                  <span className="text-white font-serif italic">{nights} Nights</span>
                </div>
                {voucherResult?.valid && (
                  <div className="flex justify-between text-[10px] uppercase tracking-widest text-emerald-500">
                    <span>Voucher ({voucherInput.trim().toUpperCase()})</span>
                    <span className="font-serif italic">-{formatIDRCurrency(discount)}</span>
                  </div>
                )}
              </div>

              {/* VOUCHER INPUT */}
              <div className="pt-6 border-t border-white/5 space-y-3">
                <label className="text-[9px] font-bold uppercase tracking-[0.3em] text-slate-600 flex items-center gap-2">
                  <TicketPercent size={12} className="text-amber-500" /> Voucher Code
                </label>
                {voucherResult?.valid ? (
                  <div className="flex items-center justify-between p-4 border border-emerald-500/30 bg-emerald-500/[0.03]">
                    <span className="text-sm font-serif italic text-emerald-400">
                      {voucherInput.trim().toUpperCase()} applied
                    </span>
                    <button type="button" onClick={handleRemoveVoucher} className="text-slate-500 hover:text-red-500 transition-colors">
                      <X size={16} />
                    </button>
                  </div>
                ) : (
                  <div className="flex gap-3">
                    <input
                      type="text"
                      value={voucherInput}
                      onChange={(e) => setVoucherInput(e.target.value.toUpperCase())}
                      placeholder="E.G. WELCOME10"
                      className="flex-1 bg-transparent border border-white/10 px-4 py-3 text-sm font-serif italic tracking-wide outline-none focus:border-amber-500/50 transition-all uppercase"
                    />
                    <button
                      type="button"
                      onClick={handleApplyVoucher}
                      disabled={isValidatingVoucher || !voucherInput.trim()}
                      className="px-6 border border-white/10 text-[9px] font-bold uppercase tracking-widest hover:border-amber-500 hover:text-amber-500 transition-all disabled:opacity-40"
                    >
                      {isValidatingVoucher ? <Loader2 className="animate-spin" size={14} /> : "Apply"}
                    </button>
                  </div>
                )}
              </div>

              <div className="pt-6 border-t border-white/5 flex justify-between items-end">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-amber-500 mb-1">Total Investment</p>
                  <p className="text-4xl font-serif tracking-tighter text-white">{formatIDRCurrency(total)}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
