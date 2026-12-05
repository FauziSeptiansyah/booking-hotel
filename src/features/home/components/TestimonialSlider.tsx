"use client";

import { useEffect, useState } from "react";
import { seedTestimonials } from "@/src/data/seed";
import { useLanguage } from "@/src/context/LanguageContext";
import { pickLocale } from "@/src/lib/locale.helper";

export default function TestimonialSlider() {
  const { lang } = useLanguage();
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const publishedData = seedTestimonials.filter((t) => t.status === "published");

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % publishedData.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [publishedData.length]);

  return (
    <section className="py-60 px-6 relative overflow-hidden bg-[#050505]">
      <div className="max-w-5xl mx-auto flex flex-col items-center">
        <div className="w-[1px] h-32 bg-gradient-to-b from-white/20 to-transparent mb-20" />

        <div className="relative w-full min-h-[450px] md:min-h-[350px] flex items-center justify-center">
          {publishedData.map((item, index) => (
            <div
              key={item.id}
              className={`absolute inset-0 flex flex-col items-center justify-center text-center transition-all duration-[2000ms] ease-in-out
              ${index === activeTestimonial
                ? "opacity-100 translate-y-0 scale-100 blur-0"
                : "opacity-0 translate-y-12 scale-95 blur-xl pointer-events-none"}`}
            >
              <blockquote className="text-2xl md:text-4xl lg:text-5xl font-serif italic text-slate-400 leading-tight max-w-4xl tracking-tight">
                &quot;{pickLocale(lang, item.contentId, item.contentEn)}&quot;
              </blockquote>

              <div className="mt-16 space-y-4">
                <p className="text-[10px] font-bold uppercase tracking-[0.6em] text-white/40 italic">
                  - {item.authorName}
                </p>
                <div className="flex flex-col items-center gap-2">
                  <p className="text-[8px] tracking-[0.4em] text-amber-500/50 uppercase font-bold">
                    {pickLocale(lang, item.authorRoleId ?? "", item.authorRoleEn ?? "")}
                  </p>
                  <div className="h-[1px] w-8 bg-white/10" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Dots */}
        <div className="flex gap-4 mt-24">
          {publishedData.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveTestimonial(i)}
              className={`h-[1px] transition-all duration-1000 ${
                i === activeTestimonial ? "w-16 bg-amber-500" : "w-4 bg-white/10"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
