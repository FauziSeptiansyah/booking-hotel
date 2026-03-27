"use client";

import { useEffect, useState } from "react";
import { Search, User, Menu } from "lucide-react";
import SearchBar from "../Searchbar";
import Link from "next/link";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const navMenu = [
    { name: "Sanctuary", path: "/home" },
    { name: "Collection", path: "/rooms" },
    { name: "Legacy", path: "/legacy" },
    { name: "Contact", path: "/contact" }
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

  return (
    <nav
      className={`fixed top-0 w-full h-24 z-50 transition-all duration-[700ms] ease-in-out
      ${isScrolled 
        ? "bg-[#050505]/90 backdrop-blur-md border-b border-white/5 py-0" 
        : "bg-transparent py-4"}`}
    >
      {/* SearchBar Overlay: Menutup seluruh layar sesuai desain terakhir */}
      <SearchBar isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />

      {/* Main Navbar Content */}
      <div className="h-full px-8 md:px-16 lg:px-24 flex items-center justify-between">
        
        {/* LOGO AREA */}
        <div className="flex items-center group">
          <Link href="/" className="relative overflow-hidden">
            <span className="text-xl md:text-2xl font-serif font-bold tracking-[0.4em] text-white uppercase transition-all duration-500 group-hover:text-amber-500">
              L'Éclat
            </span>
            {/* Underline decorative */}
            <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-amber-500 transition-all duration-500 group-hover:w-full" />
          </Link>
        </div>

        {/* MIDDLE NAVIGATION: Sync with Editorial Style */}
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
            onClick={() => setIsSearchOpen(true)}
            className="p-2 text-white/50 hover:text-amber-500 transition-colors group relative"
          >
            <Search size={18} strokeWidth={1.5} />
            <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-[7px] tracking-[0.3em] opacity-0 group-hover:opacity-100 transition-opacity uppercase font-bold text-amber-500">Search</span>
          </button>

          <Link 
            href="/login"
            className="p-2 text-white/50 hover:text-amber-500 transition-colors group relative"
          >
            <User size={18} strokeWidth={1.5} />
            <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-[7px] tracking-[0.3em] opacity-0 group-hover:opacity-100 transition-opacity uppercase font-bold text-amber-500">Identity</span>
          </Link>

          {/* MOBILE MENU TRIGGER */}
          <button className="md:hidden p-2 text-white border border-white/10 hover:border-amber-500 transition-colors">
            <Menu size={18} strokeWidth={1.5} />
          </button>
        </div>
      </div>

      {/* SUBTLE LINE AT THE BOTTOM */}
      {!isScrolled && (
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[calc(100%-4rem)] h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent" />
      )}
    </nav>
  );
}