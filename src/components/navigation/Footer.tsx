"use client";
import React from "react";
import Link from "next/link";
import { useLanguage } from "@/src/context/LanguageContext";

export default function Footer() {
  const { dict } = useLanguage();
  const currentYear = new Date().getFullYear();

  const navigationLinks = [
    { name: dict.nav.collection, href: "/rooms" },
    { name: dict.nav.legacy, href: "/legacy" },
    { name: dict.nav.sanctuary, href: "/home" },
  ];

  const resourceLinks = [
    { name: dict.footer.faq, href: "/faq" },
    { name: dict.footer.privacy, href: "/privacy" },
    { name: dict.nav.contact, href: "/contact" },
  ];

  const socialLinks = [
    { name: "Instagram", href: "https://instagram.com/leclat.sanctuary" },
    { name: "Tiktok", href: "https://tiktok.com/@leclat.sanctuary" },
    { name: "Twitter", href: "https://twitter.com/leclat_sanctuary" },
    { name: "Facebook", href: "https://facebook.com/leclat.sanctuary" },
  ];

  return (
    <footer className="bg-[#050505] pt-32 pb-16 px-8 md:px-16 lg:px-24 border-t border-white/5 relative overflow-hidden">
      
      {/* Background Decorative Text */}
      <div className="absolute right-[-5%] bottom-[-2%] text-[15vw] font-serif italic text-white/[0.02] select-none pointer-events-none uppercase tracking-tighter">
        L&apos;Éclat.
      </div>

      <div className="max-w-[1400px] mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-8 items-start mb-24">
          
          {/* BRAND AREA */}
          <div className="md:col-span-5 space-y-8">
            <h2 className="text-3xl font-serif font-bold tracking-[0.4em] text-white uppercase">
              L&apos;Éclat
            </h2>
            <p className="text-slate-500 text-[10px] uppercase tracking-[0.4em] leading-relaxed max-w-xs font-bold italic">
              {dict.footer.tagline}
            </p>
          </div>

          {/* NAVIGATION LINKS */}
          <div className="md:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-12 md:gap-8">
            <div className="space-y-6">
              <h4 className="text-amber-500 text-[9px] font-bold uppercase tracking-[0.6em] mb-8">{dict.footer.navigation}</h4>
              <ul className="space-y-4">
                {navigationLinks.map((item) => (
                  <li key={item.name}>
                    <Link href={item.href} className="text-slate-400 hover:text-white text-[9px] uppercase tracking-[0.4em] transition-colors duration-300">
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-6">
              <h4 className="text-amber-500 text-[9px] font-bold uppercase tracking-[0.6em] mb-8">{dict.footer.resources}</h4>
              <ul className="space-y-4">
                {resourceLinks.map((item) => (
                  <li key={item.name}>
                    <Link href={item.href} className="text-slate-400 hover:text-white text-[9px] uppercase tracking-[0.4em] transition-colors duration-300">
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-6 col-span-2 md:col-span-1">
              <h4 className="text-amber-500 text-[9px] font-bold uppercase tracking-[0.6em] mb-8">{dict.footer.social}</h4>
              <ul className="space-y-4">
                {socialLinks.map((item) => (
                  <li key={item.name}>
                    <a href={item.href} className="text-slate-400 hover:text-white text-[9px] uppercase tracking-[0.4em] transition-colors duration-300">
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* BOTTOM SECTION */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-6">
             <span className="text-[8px] uppercase tracking-[0.8em] text-slate-700">
                &copy; {currentYear} {dict.footer.rights}
             </span>
          </div>

          <div className="flex gap-12">
            <p className="text-[8px] uppercase tracking-[0.4em] text-slate-800 italic">
              {dict.footer.designedFor}
            </p>
            <p className="text-[8px] uppercase tracking-[0.4em] text-slate-800">
              {dict.footer.refCode}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}