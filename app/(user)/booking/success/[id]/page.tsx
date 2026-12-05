"use client";

import React, { useEffect, useState } from "react";
import { Instagram, Facebook, ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import Link from "next/link";
import { useParams, notFound } from "next/navigation";
import { toast } from "sonner";
import { getBookingById } from "@/src/features/booking/api/booking.api";
import { getRoomById } from "@/src/features/rooms/api/rooms.api";
import { formatIDRCurrency } from "@/src/lib/currency.helper";
import { formatDate } from "@/src/lib/date.helper";
import { downloadInvoice } from "@/src/lib/invoice.helper";
import { useLanguage } from "@/src/context/LanguageContext";
import { pickLocale } from "@/src/lib/locale.helper";
import type { Booking, Room } from "@/src/types";

export default function SuccessPage() {
  const params = useParams<{ id: string }>();
  const id = params?.id;
  const { lang } = useLanguage();

  const [booking, setBooking] = useState<Booking | null | undefined>(undefined);
  const [room, setRoom] = useState<Room | undefined>(undefined);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (!id) return;
    getBookingById(id).then(async (found) => {
      setBooking(found ?? null);
      if (found) {
        const foundRoom = await getRoomById(found.roomId);
        setRoom(foundRoom);
      }
      setIsReady(true);
    });
  }, [id]);

  if (!isReady) {
    return (
      <main className="bg-[#050505] min-h-screen flex items-center justify-center text-white">
        <p className="font-serif italic text-xl text-slate-600 flex items-center gap-3">
          <Loader2 className="animate-spin" size={18} /> Retrieving your reservation...
        </p>
      </main>
    );
  }

  if (!booking) {
    notFound();
  }

  const nights = Math.max(
    1,
    Math.ceil((new Date(booking.checkOut).getTime() - new Date(booking.checkIn).getTime()) / (1000 * 60 * 60 * 24)),
  );

  const handleDownloadInvoice = () => {
    downloadInvoice(booking, room, lang);
  };

  const handleShare = (platform: string) => {
    toast.success(`Tautan reservasi disalin untuk dibagikan ke ${platform}.`);
  };

  return (
    <main className="bg-[#050505] min-h-screen text-white selection:bg-amber-500/30 overflow-x-hidden">
      {/* --- 01. AMBIENT BACKGROUND --- */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-amber-500/[0.03] blur-[120px] rounded-full" />
      </div>

      <section className="relative z-10 pt-44 pb-32 px-6 md:px-12 max-w-[1600px] mx-auto">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-24">
          {/* --- LEFT SIDE: THE VIBE --- */}
          <div className="lg:col-span-7 space-y-12">
            <div>
              <span className="inline-flex items-center gap-3 mb-8 text-amber-500 font-bold tracking-[0.5em] uppercase text-[10px]">
                <CheckCircle2 size={14} /> Reservation Confirmed
              </span>

              <h1 className="text-8xl md:text-[140px] font-serif leading-[0.8] mb-12 tracking-tighter">
                Merci <br />
                <span className="italic font-light text-slate-800">Beaucoup.</span>
              </h1>
            </div>

            <div className="relative aspect-[16/10] overflow-hidden grayscale group">
              <img
                src={room?.gallery[0]?.url ?? "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=2070"}
                className="w-full h-full object-cover transition-transform duration-[3s] group-hover:scale-110"
                alt={room?.gallery[0] ? pickLocale(lang, room.gallery[0].altId, room.gallery[0].altEn) : "Luxury Hotel Interior"}
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-1000" />
            </div>

            <p className="text-xl font-serif text-slate-400 leading-relaxed italic max-w-xl">
              &quot;Pemesanan Anda telah tercatat dalam sejarah kami. Persiapkan diri untuk pengalaman yang tak terlupakan di bawah naungan cakrawala Bali.&quot;
            </p>
          </div>

          {/* --- RIGHT SIDE: THE DETAILS --- */}
          <div className="lg:col-span-5 lg:pt-32">
            <div className="bg-white/[0.02] border border-white/5 p-8 md:p-12 backdrop-blur-3xl space-y-10 relative">
              {/* STATUS BADGE */}
              <div className="absolute -top-4 right-8 bg-amber-600 text-black text-[9px] font-bold uppercase tracking-[0.3em] px-4 py-2">
                {booking.paymentStatus === "PAID" ? "Payment Settled" : booking.paymentStatus}
              </div>

              <div className="space-y-2">
                <p className="text-[9px] font-bold uppercase tracking-[0.4em] text-slate-500">Booking Reference</p>
                <p className="text-2xl font-serif tracking-widest uppercase">#{booking.bookingCode}</p>
              </div>

              {/* ROOM & PRICE DETAILS */}
              <div className="pt-10 border-t border-white/5 space-y-8">
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <p className="text-[9px] font-bold uppercase tracking-[0.4em] text-slate-500">Suite Type</p>
                    <p className="text-lg font-serif italic text-white/90">{room ? pickLocale(lang, room.nameId, room.nameEn) : "—"}</p>
                  </div>
                  <div className="text-right space-y-1">
                    <p className="text-[9px] font-bold uppercase tracking-[0.4em] text-slate-500">Duration</p>
                    <p className="text-lg font-serif italic text-white/90">{nights} Nights</p>
                  </div>
                </div>

                <div className="flex justify-between text-[10px] uppercase tracking-widest text-slate-500">
                  <span>Residency Period</span>
                  <span className="text-white font-serif italic">
                    {formatDate(booking.checkIn)} — {formatDate(booking.checkOut)}
                  </span>
                </div>

                <div className="flex justify-between items-end pt-4">
                  <div className="space-y-1">
                    <p className="text-[9px] font-bold uppercase tracking-[0.4em] text-amber-500">Total Investment</p>
                    <p className="text-4xl font-serif tracking-tighter">{formatIDRCurrency(booking.totalPrice)}</p>
                  </div>
                </div>
              </div>

              {/* ACTIONS */}
              <div className="pt-10 space-y-4">
                <button
                  onClick={handleDownloadInvoice}
                  className="w-full py-6 bg-white text-black hover:bg-amber-600 hover:text-white text-[10px] font-bold uppercase tracking-[0.5em] transition-all flex items-center justify-center gap-4 group"
                >
                  Download Invoice
                </button>

                <Link href="/" className="w-full py-6 border border-white/10 hover:border-white/40 text-[10px] font-bold uppercase tracking-[0.5em] transition-all flex items-center justify-center gap-4 group">
                  Return to Sanctuary
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

              {/* SOCIALS */}
              <div className="pt-8 flex gap-8 justify-center border-t border-white/5">
                <p className="text-[8px] uppercase tracking-[0.3em] text-slate-600 self-center">Share your journey</p>
                <div className="flex gap-4">
                  <button onClick={() => handleShare("Instagram")} aria-label="Share to Instagram">
                    <Instagram size={16} className="text-slate-500 hover:text-white transition-colors cursor-pointer" />
                  </button>
                  <button onClick={() => handleShare("Facebook")} aria-label="Share to Facebook">
                    <Facebook size={16} className="text-slate-500 hover:text-white transition-colors cursor-pointer" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
