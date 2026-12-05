"use client";
import React from "react";
import { ArrowLeft, ShieldCheck, Lock } from "lucide-react";
import Link from "next/link";
import { seedPrivacyPolicy as privacy_policy } from "@/src/data/seed";
import { useLanguage } from "@/src/context/LanguageContext";
import { pickLocale } from "@/src/lib/locale.helper";

export default function PrivacyPage() {
  const { lang, dict } = useLanguage();

  const sections = privacy_policy.sections
    .filter((section) => section.is_active)
    .sort((a, b) => a.sort_order - b.sort_order);

  const lastUpdated = new Date(privacy_policy.last_updated).toLocaleDateString(
    lang === "id" ? "id-ID" : "en-US",
    { year: "numeric", month: "long", day: "numeric" }
  );

  const title = pickLocale(lang, privacy_policy.title_id, privacy_policy.title_en);

  return (
    <main className="bg-[#050505] min-h-screen text-white selection:bg-amber-500/30 font-sans overflow-x-hidden">
      
      {/* --- AMBIENT BACKGROUND --- */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-amber-500/[0.02] blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[30%] h-[30%] bg-slate-500/[0.02] blur-[100px] rounded-full" />

        <h2 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[28vw] font-serif italic font-black text-white/[0.01] leading-none uppercase select-none tracking-tighter">
          Vault.
        </h2>
      </div>

      <section className="relative z-10 pt-44 pb-32 px-6 md:px-20 lg:px-40 max-w-[1200px] mx-auto">
        
        <div className="mb-20">
          <Link
            href="/"
            className="group inline-flex items-center gap-4 text-[9px] font-bold uppercase tracking-[0.5em] text-slate-500 hover:text-amber-500 transition-all"
          >
            <ArrowLeft
              size={14}
              className="group-hover:-translate-x-2 transition-transform"
            />
            {dict.common.backToSanctuary}
          </Link>
        </div>

        <div className="grid lg:grid-cols-12 gap-20">

          {/* --- LEFT SIDE: HEADER --- */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <span className="text-amber-500 font-bold tracking-[0.8em] uppercase text-[9px] block">
                {dict.privacy.legalDocument}
              </span>
              <h1 className="text-6xl md:text-8xl font-serif italic tracking-tighter leading-[0.8]">
                {title.split(" ")[0]} <br />
                <span className="text-slate-800 not-italic">
                  {title.split(" ").slice(1).join(" ")}
                </span>
              </h1>
            </div>
            <p className="text-slate-500 text-[10px] uppercase tracking-[0.4em] leading-relaxed max-w-xs font-bold pt-4">
              {dict.privacy.editionPrefix} {privacy_policy.version}
            </p>

            <div className="hidden lg:block pt-12">
              <div className="w-20 h-[1px] bg-amber-500/30 mb-8" />
              <Lock className="text-slate-800 mb-4" size={32} />
              <p className="text-[9px] uppercase tracking-[0.3em] text-slate-700 italic max-w-[180px]">
                {dict.privacy.founderQuoteNote}
              </p>
            </div>
          </div>

          {/* --- RIGHT SIDE: CONTENT --- */}
          <div className="lg:col-span-7 space-y-24 border-l border-white/5 pl-8 md:pl-16">
            {sections.map((privacyItem, i) => (
              <section key={privacyItem.id} className="space-y-8 group">
                <div className="flex items-center gap-6">
                  <span className="text-amber-500 font-serif italic text-2xl group-hover:tracking-widest transition-all">
                    {i + 1}.
                  </span>
                  <h3 className="text-[10px] font-bold uppercase tracking-[0.5em] text-white">
                    {pickLocale(lang, privacyItem.title_id, privacyItem.title_en)}
                  </h3>
                </div>
                <p className="text-slate-400 font-serif italic text-xl leading-relaxed">
                  {pickLocale(lang, privacyItem.content_id, privacyItem.content_en)}
                </p>
              </section>
            ))}

            {/* --- INFO BOX / TRUST GUARANTEE --- */}
            <div className="bg-white/[0.02] border border-white/5 p-12 relative overflow-hidden group hover:border-amber-500/20 transition-all duration-700">
              <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/[0.03] blur-3xl rounded-full" />

              <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center gap-8">
                <div className="p-4 bg-amber-500/5 border border-amber-500/10">
                  <ShieldCheck className="text-amber-500" size={28} />
                </div>
                <div className="space-y-3">
                  <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-white">
                    {dict.privacy.trustGuarantee}
                  </p>
                  <p className="text-xs text-slate-500 leading-relaxed italic font-serif max-w-md">
                    {dict.privacy.lastUpdatedPrefix}: {lastUpdated}. {dict.privacy.legalInquiryNote}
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
