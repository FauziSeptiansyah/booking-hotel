"use client";

import React, { useState, useMemo } from "react";
import { useParams, notFound } from "next/navigation";
import { rooms } from "@/src/data/data";
import { Calendar, ArrowLeft, Maximize2 } from "lucide-react";
import Link from "next/link";

export default function RoomDetail() {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug;

  const room = useMemo(() => {
    return rooms.find((r) => r.slug === slug);
  }, [slug]);

  if (!slug || !room) {
    notFound();
  }

  const [nights] = useState(2);

  return (
    <main className="bg-[#050505] text-white min-h-screen selection:bg-amber-500/30">
      {/* Ambient Background Layer */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-amber-500/[0.03] blur-[150px] rounded-full" />
      </div>

      <section className="relative z-10 pt-32 pb-32 px-6 md:px-12 max-w-[1600px] mx-auto">
        {/* Integrated Navigation */}
        <div className="mb-16">
          <Link
            href="/rooms"
            className="group inline-flex items-center gap-4 text-[10px] font-bold uppercase tracking-[0.6em] text-slate-600 hover:text-amber-500 transition-all"
          >
            <ArrowLeft size={14} className="group-hover:-translate-x-2 transition-transform" />
            The Collection
          </Link>
        </div>

        {/* --- 03. THE MASTER GALLERY (Fixed Layout, Improved Depth) --- */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 min-h-[75vh] mb-40">
          <div className="md:col-span-8 overflow-hidden relative group">
             {/* Overlay Label */}
            <div className="absolute top-8 left-8 z-20 opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="text-[10px] tracking-[0.5em] uppercase bg-black/40 backdrop-blur-md px-4 py-2 border border-white/10">
                Main Sanctuary
              </span>
            </div>
            
            <img
              src={room.gallery[0].url}
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-[2.5s] scale-105 group-hover:scale-100"
              alt={room.gallery[0].alt}
            />
          </div>

          <div className="md:col-span-4 grid grid-rows-2 gap-4">
            {room.gallery.slice(1, 3).map((img, i) => (
              <div key={i} className="overflow-hidden relative group h-full grayscale hover:grayscale-0 transition-all duration-1000">
                <img src={img.url} className="w-full h-full object-cover" alt={img.alt} />
              </div>
            ))}
          </div>
        </div>

        {/* --- 04. REFINED CONTENT EXPERIENCE --- */}
        <div className="grid lg:grid-cols-12 gap-20 items-start">
          
          {/* Left Column: Narrative & Details */}
          <div className="lg:col-span-7 space-y-32">
            
            {/* Split Title Design */}
            <div className="relative">
              <span className="absolute -top-12 left-0 text-[10px] font-bold uppercase tracking-[1em] text-amber-500/50">
                {room.type}
              </span>
              <h1 className="text-8xl md:text-[11rem] font-serif leading-[0.75] tracking-tighter inline-block">
                {room.name.split(" ")[0]} 
                <span className="block italic text-zinc-800 md:ml-32 mt-2 group-hover:text-zinc-700 transition-colors">
                  {room.name.split(" ").slice(1).join(" ")}
                </span>
              </h1>
            </div>

            {/* Quote & Body */}
            <div className="max-w-xl">
              <p className="text-3xl font-serif italic text-slate-200 leading-tight mb-12">
                "{room.highlightQuote}"
              </p>
              <div className="space-y-6 text-slate-500 text-sm leading-[2] tracking-wide font-light">
                <p>{room.description}</p>
              </div>
            </div>

            {/* Amenities Grid */}
            <div className="pt-24 border-t border-white/5">
              <div className="flex justify-between items-end mb-16">
                <h4 className="text-[10px] font-bold uppercase tracking-[0.5em] text-slate-700">
                  Curated Amenities
                </h4>
                <div className="h-[1px] flex-grow mx-8 bg-white/5" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-y-16 gap-x-20">
                {room.amenities.map((f, i) => (
                  <div key={i} className="group cursor-default">
                    <div className="flex items-baseline gap-4 mb-3">
                      <span className="text-[10px] font-serif text-amber-500/50">0{i + 1}</span>
                      <h5 className="text-sm font-serif italic text-white group-hover:text-amber-500 transition-colors uppercase tracking-widest">
                        {f.title}
                      </h5>
                    </div>
                    <p className="text-[10px] uppercase tracking-widest text-slate-600 pl-8 leading-relaxed">
                      {f.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: The Reservation Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-40">
            <div className="bg-[#080808] border border-white/5 p-12 relative overflow-hidden">
              {/* Decorative accent */}
              <div className="absolute top-0 right-0 w-1 h-20 bg-amber-500" />
              
              <div className="space-y-12">
                <div className="flex justify-between items-start">
                  <div className="space-y-2">
                    <p className="text-[9px] font-bold uppercase tracking-[0.4em] text-amber-500">Nightly Rate</p>
                    <p className="text-5xl font-serif tracking-tighter text-white">
                      IDR {(room.price / 1000000).toFixed(1)}M
                    </p>
                  </div>
                  <div className="text-right space-y-1">
                    <p className="text-[8px] uppercase tracking-[0.3em] text-slate-600 text-nowrap">Max Capacity</p>
                    <p className="text-sm font-serif italic">{room.guests} Persons</p>
                  </div>
                </div>

                <div className="space-y-4 pt-10 border-t border-white/5">
                  <div className="grid grid-cols-2 gap-px bg-white/5">
                    <div className="bg-[#080808] p-6 hover:bg-zinc-900 transition-colors cursor-pointer">
                      <p className="text-[8px] uppercase tracking-[0.3em] text-slate-500 mb-2">Check In</p>
                      <p className="text-xs font-serif italic">14 Feb 2026</p>
                    </div>
                    <div className="bg-[#080808] p-6 hover:bg-zinc-900 transition-colors cursor-pointer border-l border-white/5">
                      <p className="text-[8px] uppercase tracking-[0.3em] text-slate-500 mb-2">Check Out</p>
                      <p className="text-xs font-serif italic">16 Feb 2026</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-6 pt-6">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-amber-500">Investment</span>
                    <span className="text-3xl font-serif text-white">
                      IDR {(room.price * nights).toLocaleString("id-ID")}
                    </span>
                  </div>
                  
                  <button className="w-full py-8 bg-white text-black text-[10px] font-bold uppercase tracking-[0.8em] hover:bg-amber-600 hover:text-white transition-all duration-700 relative group overflow-hidden">
                    <span className="relative z-10">Reserve Now</span>
                    <div className="absolute inset-0 bg-amber-600 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                  </button>
                  
                  <p className="text-center text-[8px] uppercase tracking-[0.4em] text-slate-600 italic">
                    All inclusive of luxury taxes & service
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}