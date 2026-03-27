"use client";
import React, { useState } from "react";
import { ArrowLeft, ChevronDown } from "lucide-react";
import Link from "next/link";
import { faq_entities } from "@/src/data/data"; // ← ganti ke data baru

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  // 🔹 filter active + sort berdasarkan sort_order
  const faqData = faq_entities
    .filter((item) => item.is_active)
    .sort((a, b) => a.sort_order - b.sort_order);

  return (
    <main className="bg-[#050505] min-h-screen text-white font-sans selection:bg-amber-500/30 overflow-x-hidden">
      
      {/* --- AMBIENT BACKGROUND --- */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[10%] left-[-5%] w-[40%] h-[40%] bg-amber-500/[0.02] blur-[120px] rounded-full" />
        <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] bg-slate-500/[0.02] blur-[100px] rounded-full" />
      </div>

      <section className="relative z-10 pt-44 pb-32 px-6 md:px-20 lg:px-40 max-w-[1200px] mx-auto">
        
        <div className="mb-20">
          <Link href="/" className="group inline-flex items-center gap-4 text-[9px] font-bold uppercase tracking-[0.5em] text-slate-500 hover:text-amber-500 transition-all">
            <ArrowLeft size={14} className="group-hover:-translate-x-2 transition-transform" /> 
            Back to Sanctuary
          </Link>
        </div>

        <div className="grid lg:grid-cols-12 gap-20">
          
          {/* --- LEFT: HEADING --- */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-amber-500 font-bold tracking-[0.8em] uppercase text-[9px] block">
              Support Center
            </span>
            <h1 className="text-6xl md:text-7xl font-serif italic tracking-tighter leading-[0.9]">
              Common <br /> 
              <span className="text-slate-800 not-italic">Questions.</span>
            </h1>
            <p className="text-slate-500 text-[10px] uppercase tracking-[0.4em] leading-relaxed max-w-xs pt-4">
              Everything you need to know about the L'Éclat experience and residency protocols.
            </p>
          </div>

          {/* --- RIGHT: FAQ ACCORDION --- */}
          <div className="lg:col-span-7 space-y-2">
            {faqData.map((faq, i) => (
              <div key={faq.id} className="border-b border-white/5 group">
                <button 
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full py-10 flex justify-between items-center text-left"
                >
                  <div className="flex items-start gap-6">
                    <span className="text-[10px] font-serif italic text-slate-700 mt-1.5">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className={`text-xl md:text-2xl font-serif transition-all duration-500 ${openIndex === i ? 'text-amber-500 tracking-wide' : 'text-white/70 group-hover:text-white'}`}>
                      {faq.question}
                    </span>
                  </div>
                  <div className={`p-2 border border-white/5 transition-all duration-500 ${openIndex === i ? 'rotate-180 border-amber-500/30 bg-amber-500/5' : ''}`}>
                    <ChevronDown size={14} className={openIndex === i ? 'text-amber-500' : 'text-slate-600'} />
                  </div>
                </button>

                <div className={`transition-all duration-700 ease-in-out overflow-hidden ${openIndex === i ? 'max-h-[300px] opacity-100 pb-12' : 'max-h-0 opacity-0'}`}>
                  <div className="pl-[52px] pr-12">
                    <p className="text-slate-400 font-serif italic text-lg leading-relaxed border-l border-amber-500/20 pl-8">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* --- BOTTOM CALL TO ACTION --- */}
        <div className="mt-40 relative">
          <div className="absolute inset-0 flex items-center" aria-hidden="true">
            <div className="w-full border-t border-white/5"></div>
          </div>
          <div className="relative flex justify-center">
            <div className="bg-[#050505] px-12 py-4 border border-white/5 group hover:border-amber-500/30 transition-colors">
              <p className="text-[9px] uppercase tracking-[0.5em] text-slate-600 mb-2">Still need assistance?</p>
              <Link href="/contact" className="flex items-center gap-3 text-lg font-serif italic text-white group-hover:text-amber-500 transition-colors">
                Contact our Private Concierge <span className="not-italic ml-2">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
