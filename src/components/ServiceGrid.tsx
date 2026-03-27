"use client";

import React from "react";
import { services } from "@/src/data/data";

const marqueeText =
  "Silent Service — Absolute Privacy — Bespoke Gastronomy — Architectural Void —";

export default function ServiceGrid() {
  return (
    <section className="py-40 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6 overflow-hidden">
        {/* Marquee Effect */}
        <div className="flex whitespace-nowrap animate-marquee py-10 opacity-10">
          <span className="text-[10vw] font-serif italic px-10 uppercase tracking-tighter italic">
            {marqueeText}
          </span>
        </div>

        {/* Grid Area */}
        <div className="grid md:grid-cols-3 gap-0 mt-20 border border-white/5">
          {services.map((data, i) => {
            const label = String(data.id).padStart(2, "0");

            return (
              <div
                key={i}
                // Pakai border-b untuk mobile, dan hapus border-r di item terakhir md:
                className={`p-12 lg:p-16 border-b md:border-b-0 border-white/5 group hover:bg-white/[0.02] transition-all duration-700 
          ${i !== services.length - 1 ? "md:border-r" : ""}`}
              >
                {/* Nomor Index - Dibuat lebih bold dan tracking lebar */}
                <div className="flex items-center gap-4 mb-12">
                  <span className="text-[10px] font-bold tracking-[0.5em] text-amber-500/60 group-hover:text-amber-500 transition-colors duration-500">
                    {label}
                  </span>
                  <div className="h-[1px] w-8 bg-white/5 group-hover:w-12 group-hover:bg-amber-500/30 transition-all duration-700" />
                </div>

                {/* Judul Service */}
                <h3 className="text-3xl lg:text-4xl font-serif italic text-white/90 group-hover:text-white transition-colors mb-8">
                  {data.name}
                </h3>

                {/* Deskripsi - Ukuran sedikit naik ke 11px biar lebih legible */}
                <p className="text-[11px] uppercase tracking-[0.3em] text-slate-500 leading-[2] group-hover:text-slate-400 transition-colors duration-500">
                  {data.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
