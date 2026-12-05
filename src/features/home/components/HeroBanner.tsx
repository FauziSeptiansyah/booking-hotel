"use client";

import React from "react";
import { seedHeroBanner } from "@/src/data/seed";
import { useLanguage } from "@/src/context/LanguageContext";
import { pickLocale } from "@/src/lib/locale.helper";

export default function HeroBanner() {
  const { lang } = useLanguage();

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image Area */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#050505]/60 to-[#050505]" />
        <img
          src={seedHeroBanner.image.url}
          className="w-full h-full object-cover grayscale opacity-40 scale-110 animate-slow-zoom"
          alt={pickLocale(lang, seedHeroBanner.image.altId, seedHeroBanner.image.altEn)}
        />
      </div>

      {/* Content Area */}
      <div className="relative z-10 text-center space-y-8">
        <p className="text-amber-500 font-bold tracking-[1.2em] uppercase text-[8px] animate-fade-in">
          {pickLocale(lang, seedHeroBanner.eyebrowId, seedHeroBanner.eyebrowEn)}
        </p>
        <h1 className="text-8xl md:text-[160px] font-serif leading-none tracking-tighter opacity-90">
          {pickLocale(lang, seedHeroBanner.titleId, seedHeroBanner.titleEn)}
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
