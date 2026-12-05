"use client";
import React from "react";
import { ArrowLeft, History, Award, Compass } from "lucide-react";
import Link from "next/link";
import { seedBrandStory as brandStory } from "@/src/data/seed";
import { useLanguage } from "@/src/context/LanguageContext";
import { pickLocale } from "@/src/lib/locale.helper";

export default function LegacyPage() {
  const { lang, dict } = useLanguage();

  const iconMap = {
    1926: <History size={18} />,
    1960: <Compass size={18} />,
    2026: <Award size={18} />
  };

  const heroHeadline = pickLocale(lang, brandStory.hero.headlineId, brandStory.hero.headlineEn);
  const heroSubheadline = pickLocale(lang, brandStory.hero.subheadlineId ?? "", brandStory.hero.subheadlineEn ?? "");
  const heroDescription = pickLocale(lang, brandStory.hero.descriptionId, brandStory.hero.descriptionEn);

  return (
    <main className="bg-[#050505] min-h-screen text-white font-sans selection:bg-amber-500/30 overflow-x-hidden">
      
      {/* --- AMBIENT BACKGROUND ELEMENTS --- */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-amber-500/[0.03] blur-[120px] rounded-full" />
        <h2 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[30vw] font-serif italic font-black text-white/[0.02] leading-none uppercase select-none tracking-tighter">
          {heroHeadline}
        </h2>
      </div>

      <section className="relative z-10 pt-44 pb-32 px-6 md:px-20 lg:px-40 max-w-[1400px] mx-auto">

        <div className="mb-20">
          <Link href="/" className="group inline-flex items-center gap-4 text-[9px] font-bold uppercase tracking-[0.5em] text-slate-500 hover:text-amber-500 transition-all">
            <ArrowLeft size={14} className="group-hover:-translate-x-2 transition-transform" />
            {dict.common.backToSanctuary}
          </Link>
        </div>

        <div className="grid lg:grid-cols-12 gap-20 items-start">

          {/* --- LEFT COLUMN: CONTENT --- */}
          <div className="lg:col-span-7 space-y-16">
            <div className="space-y-6">
              <span className="text-amber-500 font-bold tracking-[0.8em] uppercase text-[9px] block">
                {heroSubheadline}
              </span>
              <h1 className="text-7xl md:text-9xl font-serif italic tracking-tighter leading-[0.8]">
                {heroHeadline}
              </h1>
            </div>

            <p className="text-xl md:text-2xl font-serif italic text-slate-400 leading-relaxed max-w-2xl border-l border-amber-500/20 pl-8">
              {heroDescription}
            </p>

            <div className="space-y-20 pt-12">
              {brandStory.milestones.map((milestone, idx) => (
                <div key={milestone.id} className="flex gap-10 group relative">
                  {idx !== brandStory.milestones.length - 1 && (
                    <div className="absolute left-[9px] top-10 w-[1px] h-24 bg-white/5 group-hover:bg-amber-500/20 transition-colors" />
                  )}
                  
                  <div className="text-amber-600 pt-1 relative z-10 bg-[#050505]">
                    {iconMap[milestone.year as keyof typeof iconMap]}
                  </div>
                  
                  <div className="space-y-3 pb-8">
                    <p className="text-amber-500 font-bold text-[10px] tracking-[0.4em] uppercase">
                      {milestone.year}
                    </p>
                    <h3 className="text-3xl font-serif italic text-white group-hover:translate-x-2 transition-transform duration-500">
                      {pickLocale(lang, milestone.titleId, milestone.titleEn)}
                    </h3>
                    <p className="text-slate-500 text-sm leading-relaxed tracking-wide max-w-md font-light">
                      {pickLocale(lang, milestone.descriptionId, milestone.descriptionEn)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* --- RIGHT COLUMN: VISUAL --- */}
          <div className="lg:col-span-5 sticky top-44">
            <div className="space-y-8 group">
              <div className="relative aspect-[3/4] overflow-hidden border border-white/5 bg-zinc-900 shadow-2xl">
                <img
                  src={brandStory.archive.media.url}
                  alt={pickLocale(lang, brandStory.archive.media.altId, brandStory.archive.media.altEn)}
                  className="w-full h-full object-cover grayscale opacity-40 group-hover:opacity-60 group-hover:scale-105 transition-all duration-[4s]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent" />

                <div className="absolute bottom-10 left-10">
                    <p className="text-[9px] uppercase tracking-[0.5em] text-white/50 italic mb-2">
                      {dict.legacy.refNoPrefix} {brandStory.archive.referenceCode}
                    </p>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-500/80">
                      {pickLocale(lang, brandStory.archive.collectionNameId, brandStory.archive.collectionNameEn)}
                    </p>
                </div>
              </div>

              <div className="p-8 border border-white/5 bg-white/[0.01] backdrop-blur-sm">
                <p className="text-[9px] uppercase tracking-[0.4em] text-slate-600 mb-4 font-bold italic">
                  {dict.legacy.foundersNote}
                </p>
                <p className="font-serif italic text-slate-400 text-sm leading-relaxed">
                  &quot;{pickLocale(lang, brandStory.founderQuote.quoteId, brandStory.founderQuote.quoteEn)}&quot;
                </p>
                <div className="mt-6 flex justify-end">
                    <span className="text-[8px] uppercase tracking-widest text-slate-700">
                      — {brandStory.founderQuote.authorName}, {brandStory.founderQuote.year}
                    </span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      <div className="relative z-10 py-32 border-t border-white/5">
        <div className="max-w-[1000px] mx-auto text-center space-y-8 px-6">
            <p className="text-amber-500 font-bold tracking-[0.8em] uppercase text-[9px]">
              {pickLocale(lang, brandStory.callToAction.headlineId, brandStory.callToAction.headlineEn)}
            </p>
            <h4 className="text-4xl md:text-5xl font-serif italic">
              {pickLocale(lang, brandStory.callToAction.descriptionId ?? "", brandStory.callToAction.descriptionEn ?? "")}
            </h4>
            <Link
              href={brandStory.callToAction.button.url}
              className="inline-block mt-8 px-12 py-5 bg-white text-black text-[10px] font-bold uppercase tracking-[0.4em] hover:bg-amber-600 hover:text-white transition-all duration-500"
            >
                {pickLocale(lang, brandStory.callToAction.button.labelId, brandStory.callToAction.button.labelEn)}
            </Link>
        </div>
      </div>
    </main>
  );
}
