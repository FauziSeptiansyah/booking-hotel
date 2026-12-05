"use client";

import { useEffect, useState } from "react";
import { Search, User, Menu, X } from "lucide-react";
import RoomSearchOverlay from "@/src/features/rooms/components/RoomSearchOverlay";
import Link from "next/link";
import { useAuth } from "@/src/providers/AuthProvider";
import { useLanguage } from "@/src/context/LanguageContext";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { isAuthenticated } = useAuth();
  const { dict, lang, setLang } = useLanguage();

  const navMenu = [
    { name: dict.nav.sanctuary, path: "/home" },
    { name: dict.nav.collection, path: "/rooms" },
    { name: dict.nav.legacy, path: "/legacy" },
    { name: dict.nav.contact, path: "/contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const openSearch = () => {
    setIsSearchOpen(true);
    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 w-full h-24 z-50 transition-all duration-[700ms] ease-in-out
      ${isScrolled
        ? "bg-[#050505]/90 backdrop-blur-md border-b border-white/5 py-0"
        : "bg-transparent py-4"}`}
    >
      <RoomSearchOverlay isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />

      {/* Main Navbar Content */}
      <div className="h-full px-8 md:px-16 lg:px-24 flex items-center justify-between">
        {/* LOGO AREA */}
        <div className="flex items-center group">
          <Link href="/" className="relative overflow-hidden">
            <span className="text-xl md:text-2xl font-serif font-bold tracking-[0.4em] text-white uppercase transition-all duration-500 group-hover:text-amber-500">
              L&apos;Éclat
            </span>
            <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-amber-500 transition-all duration-500 group-hover:w-full" />
          </Link>
        </div>

        {/* MIDDLE NAVIGATION */}
        <div className="hidden md:flex items-center gap-16">
          {navMenu.map((item) => (
            <Link
              key={item.name}
              href={item.path}
              className="text-[9px] font-bold tracking-[0.6em] text-slate-500 uppercase hover:text-white hover:italic transition-all duration-300 relative group"
            >
              {item.name}
              <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 bg-amber-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
            </Link>
          ))}
        </div>

        {/* ACTION ICONS */}
        <div className="flex items-center gap-10">
          <button
            onClick={openSearch}
            className="p-2 text-white/50 hover:text-amber-500 transition-colors group relative"
          >
            <Search size={18} strokeWidth={1.5} />
            <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-[7px] tracking-[0.3em] opacity-0 group-hover:opacity-100 transition-opacity uppercase font-bold text-amber-500">{dict.nav.search}</span>
          </button>

          <Link
            href={isAuthenticated ? "/account" : "/login"}
            className="p-2 text-white/50 hover:text-amber-500 transition-colors group relative"
          >
            <User size={18} strokeWidth={1.5} />
            <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-[7px] tracking-[0.3em] opacity-0 group-hover:opacity-100 transition-opacity uppercase font-bold text-amber-500">
              {isAuthenticated ? dict.nav.account : dict.nav.identity}
            </span>
          </Link>

          {/* LANGUAGE SWITCHER */}
          <button
            onClick={() => setLang(lang === "id" ? "en" : "id")}
            className="px-3 py-1.5 border border-white/10 text-[9px] font-bold uppercase tracking-widest text-white/50 hover:text-amber-500 hover:border-amber-500/40 transition-colors"
            aria-label="Toggle language"
          >
            {lang === "id" ? "EN" : "ID"}
          </button>

          {/* MOBILE MENU TRIGGER */}
          <button
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            className="md:hidden p-2 text-white border border-white/10 hover:border-amber-500 transition-colors"
          >
            {isMobileMenuOpen ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU DRAWER */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-24 left-0 w-full bg-[#050505]/98 backdrop-blur-xl border-b border-white/5">
          <div className="flex flex-col px-8 py-10 gap-8">
            {navMenu.map((item) => (
              <Link
                key={item.name}
                href={item.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-sm font-bold tracking-[0.4em] text-slate-400 uppercase hover:text-amber-500 transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* SUBTLE LINE AT THE BOTTOM */}
      {!isScrolled && (
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[calc(100%-4rem)] h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent" />
      )}
    </nav>
  );
}
