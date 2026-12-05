"use client";

import React from "react";
import Link from "next/link";
import { seedPromotions } from "@/src/data/seed";
import { useLanguage } from "@/src/context/LanguageContext";
import { pickLocale } from "@/src/lib/locale.helper";

export default function PromotionSection() {
  const { lang } = useLanguage();
  const promotion = seedPromotions.find((promo) => promo.status === "published");

  if (!promotion) return null;

  const headline = pickLocale(lang, promotion.headlineId, promotion.headlineEn);

  return (
    <section className="py-60 flex items-center justify-center px-6">
      <div className="relative group max-w-4xl w-full">
        {/* Animated Border Frame */}
        <div className="absolute -inset-10 border border-white/[0.03] scale-110 group-hover:scale-100 transition-transform duration-[2s]" />

        {/* Card Content */}
        <div className="relative bg-zinc-900/40 backdrop-blur-3xl p-20 text-center space-y-10">
          <p className="text-amber-500 font-bold tracking-[1em] uppercase text-[9px]">
            {pickLocale(lang, promotion.nameId, promotion.nameEn)}
          </p>

          <h2 className="text-6xl md:text-8xl font-serif italic tracking-tighter leading-none">
            {headline.split(" ")[0]} <br />{" "}
            <span className="not-italic text-slate-700">
              {headline.split(" ").slice(1).join(" ")}
            </span>
          </h2>

          <p className="text-slate-500 font-serif italic text-xl max-w-md mx-auto">
            {pickLocale(lang, promotion.summaryId, promotion.summaryEn)}
          </p>

          <Link
            href={promotion.callToAction.url}
            className="inline-block text-[9px] font-bold uppercase tracking-[0.8em] text-white border border-white/10 px-12 py-5 hover:bg-white hover:text-black transition-all"
          >
            {pickLocale(lang, promotion.callToAction.labelId, promotion.callToAction.labelEn)}
          </Link>
        </div>
      </div>
    </section>
  );
}
