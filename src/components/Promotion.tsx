"use client";

import React from "react";

// 1. DEFINISI TYPE
interface Promotion {
  id: string;
  name: string;
  headline: string;
  description: string;
  callToAction: {
    label: string;
    url: string;
  };
  status: string;
}

// 2. DATA (Self-contained)
const promotions: Promotion[] = [
  {
    id: "promo-winter-2026",
    name: "The Winter Offer",
    headline: "The Ethereal Nights",
    description: "Keistimewaan 30% bagi mereka yang mengerti nilai keheningan di atas segalanya.",
    callToAction: {
      label: "Claim Privilege",
      url: "/reserve",
    },
    status: "published",
  },
];

export default function PromotionSection() {
  // Logic pencarian promo "published" tetap sama
  const promotion = promotions.find((promo) => promo.status === "published");

  // Jika tidak ada promo yang published, section tidak muncul
  if (!promotion) return null;

  return (
    <section className="py-60 flex items-center justify-center px-6">
      <div className="relative group max-w-4xl w-full">
        {/* Animated Border Frame */}
        <div className="absolute -inset-10 border border-white/[0.03] scale-110 group-hover:scale-100 transition-transform duration-[2s]" />
        
        {/* Card Content */}
        <div className="relative bg-zinc-900/40 backdrop-blur-3xl p-20 text-center space-y-10">
          <p className="text-amber-500 font-bold tracking-[1em] uppercase text-[9px]">
            {promotion.name}
          </p>

          <h2 className="text-6xl md:text-8xl font-serif italic tracking-tighter leading-none">
            {/* Logic split tetap dipertahankan: Kata pertama italic, sisanya slate-700 */}
            {promotion.headline.split(" ")[0]} <br />{" "}
            <span className="not-italic text-slate-700">
              {promotion.headline.split(" ").slice(1).join(" ")}
            </span>
          </h2>

          <p className="text-slate-500 font-serif italic text-xl max-w-md mx-auto">
            {promotion.description}
          </p>

          <button className="text-[9px] font-bold uppercase tracking-[0.8em] text-white border border-white/10 px-12 py-5 hover:bg-white hover:text-black transition-all">
            {promotion.callToAction.label}
          </button>
        </div>
      </div>
    </section>
  );
}