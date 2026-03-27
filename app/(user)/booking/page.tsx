"use client";
import React, { useState, useEffect } from 'react';
import { 
  ChevronRight, 
  ArrowLeft,
  CreditCard,
  Wallet,
  Banknote,
  Calendar,
  Users,
  ShieldCheck,
  Check
} from 'lucide-react';
import Link from 'next/link';

export default function MultiStepBooking() {
  const [step, setStep] = useState(1);
  const [dates, setDates] = useState({ checkIn: '2026-02-14', checkOut: '2026-02-16' });
  const [nights, setNights] = useState(2);
  const pricePerNight = 9350000;

  // Step 2: Hitung jumlah malam otomatis
  useEffect(() => {
    const start = new Date(dates.checkIn);
    const end = new Date(dates.checkOut);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    setNights(diffDays > 0 ? diffDays : 1);
  }, [dates]);

  const steps = ["Schedule", "Guest Info", "Payment", "Review"];

  return (
    <main className="bg-[#050505] min-h-screen text-white selection:bg-amber-500/30 overflow-x-hidden">
      
      {/* --- 01. AMBIENT LAYER --- */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[10%] right-[-5%] w-[40%] h-[40%] bg-amber-500/[0.03] blur-[150px] rounded-full" />
      </div>

      <section className="relative z-10 pt-44 pb-32 px-6 md:px-12 max-w-[1600px] mx-auto">
        
        {/* --- 02. INTEGRATED NAV (Sesuai Contact/Room Detail) --- */}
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
                <span className={`text-[8px] font-bold uppercase tracking-[0.3em] whitespace-nowrap ${step >= i + 1 ? 'text-amber-500' : 'text-slate-700'}`}>
                  0{i + 1} — {name}
                </span>
                <div className={`h-[1px] w-full transition-all duration-1000 ${step >= i + 1 ? 'bg-amber-500' : 'bg-white/5'}`} />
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
                      onChange={(e) => setDates({...dates, checkIn: e.target.value})}
                      className="w-full bg-white/[0.02] border border-white/5 p-6 font-serif text-xl outline-none focus:border-amber-500/50 transition-all [color-scheme:dark]" 
                    />
                  </div>
                  <div className="group relative">
                    <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-4 block">Departure Date</label>
                    <input 
                      type="date" 
                      value={dates.checkOut}
                      onChange={(e) => setDates({...dates, checkOut: e.target.value})}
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
                    <input type="text" placeholder="LEGAL NAME PER PASSPORT" className="w-full bg-transparent border-b border-white/10 py-4 font-serif text-2xl outline-none focus:border-amber-500 transition-all" />
                  </div>
                  <div className="grid md:grid-cols-2 gap-10">
                    <div className="group">
                      <label className="text-[10px] uppercase tracking-widest text-slate-700 font-bold group-focus-within:text-amber-500 transition-colors">Digital Mail</label>
                      <input type="email" placeholder="ADDRESS@DOMAIN.COM" className="w-full bg-transparent border-b border-white/10 py-4 font-serif text-xl outline-none focus:border-amber-500 transition-all" />
                    </div>
                    <div className="group">
                      <label className="text-[10px] uppercase tracking-widest text-slate-700 font-bold group-focus-within:text-amber-500 transition-colors">Phone</label>
                      <input type="tel" placeholder="+62" className="w-full bg-transparent border-b border-white/10 py-4 font-serif text-xl outline-none focus:border-amber-500 transition-all" />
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
                  {['Credit Card', 'Bank Transfer', 'Digital Wallet'].map((m, i) => (
                    <div key={i} className="group flex items-center justify-between p-8 border border-white/5 bg-white/[0.01] hover:border-amber-500/50 cursor-pointer transition-all">
                      <span className="font-serif text-xl italic">{m}</span>
                      <ChevronRight size={18} className="text-slate-800 group-hover:text-amber-500 transition-colors" />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* STEP 4: REVIEW */}
            {step === 4 && (
              <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
                <h2 className="text-3xl font-serif italic text-slate-400">Final Verification</h2>
                <div className="space-y-6">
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
                <button onClick={() => setStep(s => s - 1)} className="group flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.4em] text-slate-500 hover:text-white transition-all">
                  <ArrowLeft size={16} className="group-hover:-translate-x-2 transition-transform" /> Back
                </button>
              )}
              <button 
                onClick={() => step < 4 ? setStep(s => s + 1) : null}
                className="flex-1 py-8 bg-white text-black font-bold text-[10px] uppercase tracking-[0.6em] hover:bg-amber-600 hover:text-white transition-all duration-500 flex items-center justify-center gap-4 group"
              >
                {step === 4 ? 'Confirm & Pay' : 'Continue'}
                <ChevronRight size={16} className="group-hover:translate-x-2 transition-transform" />
              </button>
            </div>
          </div>

          {/* --- 05. RIGHT: SUMMARY (The Invitation) --- */}
          <div className="lg:col-span-5">
            <div className="sticky top-32 space-y-10 bg-white/[0.02] border border-white/5 p-12 backdrop-blur-3xl">
              <div className="space-y-6">
                <div className="aspect-[16/9] overflow-hidden grayscale opacity-50">
                  <img src="https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=2074" className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className="text-amber-500 text-[8px] font-bold uppercase tracking-widest mb-2">Selected Suite</p>
                  <h3 className="text-3xl font-serif tracking-tighter">Royal Infinity</h3>
                </div>
              </div>

              <div className="space-y-4 pt-10 border-t border-white/5">
                <div className="flex justify-between text-[10px] uppercase tracking-widest text-slate-500">
                  <span>Rate per Night</span>
                  <span className="text-white font-serif italic">IDR 9.35M</span>
                </div>
                <div className="flex justify-between text-[10px] uppercase tracking-widest text-slate-500">
                  <span>Duration</span>
                  <span className="text-white font-serif italic">{nights} Nights</span>
                </div>
                <div className="pt-6 border-t border-white/5 flex justify-between items-end">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-amber-500 mb-1">Total Investment</p>
                    <p className="text-4xl font-serif tracking-tighter text-white">IDR {(pricePerNight * nights / 1000000).toFixed(1)}M</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>
    </main>
  );
}