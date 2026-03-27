"use client";

import React from "react";
import { heroBanner } from "@/src/data/data";

export default function HeroBanner() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image Area */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#050505]/60 to-[#050505]" />
        <img
          src={heroBanner.image.url}
          className="w-full h-full object-cover grayscale opacity-40 scale-110 animate-slow-zoom"
          alt={heroBanner.image.alt}
        />
      </div>

      {/* Content Area */}
      <div className="relative z-10 text-center space-y-8">
        <p className="text-amber-500 font-bold tracking-[1.2em] uppercase text-[8px] animate-fade-in">
          {heroBanner.eyebrow}
        </p>
        <h1 className="text-8xl md:text-[160px] font-serif leading-none tracking-tighter opacity-90">
          {heroBanner.title}
          <span className="italic text-slate-800">.</span>
        </h1>
        
        {/* Scroll Indicator */}
        <div className="flex justify-center">
          <div className="h-20 w-[1px] bg-gradient-to-b from-amber-500 to-transparent animate-bounce-slow" />
        </div>
      </div>
    </section>
  );
}