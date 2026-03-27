"use client";
import React from 'react';
import { Download, Instagram, Facebook, ArrowRight, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

export default function SuccessPage() {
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
                <span className="italic font-light text-slate-800">
                  Beaucoup.
                </span>
              </h1>
            </div>

            <div className="relative aspect-[16/10] overflow-hidden grayscale group">
              <img
                src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=2070"
                className="w-full h-full object-cover transition-transform duration-[3s] group-hover:scale-110"
                alt="Luxury Hotel Interior"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-1000" />
            </div>

            <p className="text-xl font-serif text-slate-400 leading-relaxed italic max-w-xl">
              "Pemesanan Anda telah tercatat dalam sejarah kami. Persiapkan diri untuk pengalaman yang tak terlupakan di bawah naungan cakrawala Bali."
            </p>
          </div>

          {/* --- RIGHT SIDE: THE DETAILS --- */}
          <div className="lg:col-span-5 lg:pt-32">
            <div className="bg-white/[0.02] border border-white/5 p-8 md:p-12 backdrop-blur-3xl space-y-10 relative">
              
              {/* STATUS BADGE */}
              <div className="absolute -top-4 right-8 bg-amber-600 text-black text-[9px] font-bold uppercase tracking-[0.3em] px-4 py-2">
                Payment Settled
              </div>

              <div className="space-y-2">
                <p className="text-[9px] font-bold uppercase tracking-[0.4em] text-slate-500">Booking Reference</p>
                <p className="text-2xl font-serif tracking-widest uppercase">#LX-99281</p>
              </div>

              {/* ROOM & PRICE DETAILS */}
              <div className="pt-10 border-t border-white/5 space-y-8">
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <p className="text-[9px] font-bold uppercase tracking-[0.4em] text-slate-500">Suite Type</p>
                    <p className="text-lg font-serif italic text-white/90">Royal Infinity Suite</p>
                  </div>
                  <div className="text-right space-y-1">
                    <p className="text-[9px] font-bold uppercase tracking-[0.4em] text-slate-500">Duration</p>
                    <p className="text-lg font-serif italic text-white/90">2 Nights</p>
                  </div>
                </div>

                <div className="flex justify-between items-end pt-4">
                  <div className="space-y-1">
                    <p className="text-[9px] font-bold uppercase tracking-[0.4em] text-amber-500">Total Investment</p>
                    <p className="text-4xl font-serif tracking-tighter">IDR 18.7M</p>
                  </div>
                </div>
              </div>

              {/* ACTIONS */}
              <div className="pt-10 space-y-4">
                <button className="w-full py-6 bg-white text-black hover:bg-amber-600 hover:text-white text-[10px] font-bold uppercase tracking-[0.5em] transition-all flex items-center justify-center gap-4 group">
                  Download Invoice
                  <Download size={16} className="group-hover:-translate-y-1 transition-transform" />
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
                  <Instagram size={16} className="text-slate-500 hover:text-white transition-colors cursor-pointer" />
                  <Facebook size={16} className="text-slate-500 hover:text-white transition-colors cursor-pointer" />
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>
    </main>
  );
}