"use client";

import React, { useState } from "react";
import { Search, Calendar, Users, BedDouble, ChevronDown, ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
// IMPORT DATA ROOMS LO DI SINI
// import { rooms } from "@/data/data"; 

interface SearchBarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SearchBar({ isOpen, onClose }: SearchBarProps) {
  const router = useRouter();
  
  // --- STATES ---
  const [query, setQuery] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [type, setType] = useState("All Suites");
  const [isTypeOpen, setIsTypeOpen] = useState(false);
  const [guests, setGuests] = useState("2 Persons");
  const [isGuestOpen, setIsGuestOpen] = useState(false);

  // --- LOGIC SEARCH ---
  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Kita pake URLSearchParams supaya filter kebawa ke halaman /rooms
    const params = new URLSearchParams();
    
    // 1. Filter Nama (Slug)
    if (query.trim()) {
      params.set("name", query.toLowerCase());
    }
    
    // 2. Filter Tipe (Jangan kirim kalau "All Suites")
    if (type !== "All Suites") {
      params.set("type", type);
    }
    
    // 3. Filter Tamu (Ambil angkanya aja, misal "2")
    const guestCount = guests.split(" ")[0];
    params.set("capacity", guestCount);

    // 4. Filter Tanggal
    if (checkIn) {
      params.set("checkin", checkIn);
    }

    // Pindah ke halaman room dengan query string
    // Contoh hasil: /rooms?name=royal&type=Penthouse&capacity=2
    router.push(`/rooms?${params.toString()}`);
    
    // Reset & Close
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden">
      {/* Overlay Backdrop */}
      <div className="absolute inset-0 bg-[#050505]/98 backdrop-blur-3xl" onClick={onClose} />

      <div className={`relative w-full max-w-6xl px-6 transition-all duration-1000 ${isOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
        
        <form onSubmit={handleSearchSubmit} className="space-y-1">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-px bg-white/10 border border-white/10">
            
            {/* 1. IDENTITY - Cari berdasarkan Nama */}
            <label className="bg-black/60 p-8 group transition-colors hover:bg-white/[0.02] cursor-text">
              <div className="flex items-center gap-3 text-[9px] font-bold uppercase tracking-[0.4em] text-amber-500/60 mb-4 transition-colors group-hover:text-amber-500">
                <Search size={10} /> Identity
              </div>
              <input 
                type="text"
                placeholder="Search by name..."
                className="bg-transparent w-full outline-none text-sm font-serif italic text-white placeholder:text-zinc-800"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>

            {/* 2. SUITE TYPE - Filter Tipe Kamar */}
            <div className="bg-black/60 relative border-t md:border-t-0 md:border-l border-white/10 group">
              <button
                type="button"
                onClick={() => { setIsTypeOpen(!isTypeOpen); setIsGuestOpen(false); }}
                className="w-full h-full p-8 text-left transition-colors hover:bg-white/[0.02]"
              >
                <div className="flex items-center gap-3 text-[9px] font-bold uppercase tracking-[0.4em] text-amber-500/60 mb-4 transition-colors group-hover:text-amber-500">
                  <BedDouble size={10} /> Sanctuary Type
                </div>
                <div className="flex items-center justify-between w-full text-sm font-serif italic text-white/90">
                  {type}
                  <ChevronDown size={10} className={`text-amber-500/60 transition-transform ${isTypeOpen ? "rotate-180" : ""}`} />
                </div>
              </button>

              {isTypeOpen && (
                <div className="absolute top-[calc(100%+1px)] left-[-1px] right-[-1px] bg-[#0a0a0a] border border-white/10 py-4 z-40 shadow-2xl">
                  {["All Suites", "Private Villa", "Penthouse", "Master Suite"].map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      className={`w-full text-left px-8 py-3 text-[9px] font-bold uppercase tracking-[0.2em] transition-colors ${type === opt ? "text-amber-500 bg-white/5" : "text-slate-500 hover:text-white hover:bg-white/5"}`}
                      onClick={() => { setType(opt); setIsTypeOpen(false); }}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* 3. CHECK IN - Filter Tanggal */}
            <label className="bg-black/60 p-8 border-t md:border-t-0 md:border-l border-white/10 group transition-colors hover:bg-white/[0.02] cursor-pointer">
              <div className="flex items-center gap-3 text-[9px] font-bold uppercase tracking-[0.4em] text-amber-500/60 mb-4 transition-colors group-hover:text-amber-500">
                <Calendar size={10} /> Check In
              </div>
              <input 
                type="date"
                className="bg-transparent w-full outline-none text-[10px] font-bold uppercase tracking-widest text-white [color-scheme:dark] cursor-pointer"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
              />
            </label>

            {/* 4. PERSONNEL - Filter Kapasitas */}
            <div className="bg-black/60 relative border-t md:border-t-0 md:border-l border-white/10 group">
              <button
                type="button"
                onClick={() => { setIsGuestOpen(!isGuestOpen); setIsTypeOpen(false); }}
                className="w-full h-full p-8 text-left transition-colors hover:bg-white/[0.02]"
              >
                <div className="flex items-center gap-3 text-[9px] font-bold uppercase tracking-[0.4em] text-amber-500/60 mb-4 transition-colors group-hover:text-amber-500">
                  <Users size={10} /> Personnel
                </div>
                <div className="flex items-center justify-between w-full text-sm font-serif italic text-white/90">
                  {guests}
                  <ChevronDown size={10} className={`text-amber-500/60 transition-transform ${isGuestOpen ? "rotate-180" : ""}`} />
                </div>
              </button>

              {isGuestOpen && (
                <div className="absolute top-[calc(100%+1px)] left-[-1px] right-[-1px] bg-[#0a0a0a] border border-white/10 py-4 z-40 shadow-2xl">
                  {["1 Person", "2 Persons", "4 Persons", "6 Persons"].map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      className={`w-full text-left px-8 py-3 text-[9px] font-bold uppercase tracking-[0.2em] transition-colors ${guests === opt ? "text-amber-500 bg-white/5" : "text-slate-500 hover:text-white hover:bg-white/5"}`}
                      onClick={() => { setGuests(opt); setIsGuestOpen(false); }}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              )}
            </div>

          </div>

          {/* Tombol Submit */}
          <button type="submit" className="w-full mt-12 group relative overflow-hidden bg-white py-7 transition-all duration-700">
            <div className="relative z-10 flex items-center justify-center gap-6">
              <span className="text-black group-hover:text-white text-[10px] font-bold uppercase tracking-[0.8em]">Unveil Sanctuary</span>
              <ArrowRight size={14} className="text-black group-hover:text-white group-hover:translate-x-4 transition-all duration-700" />
            </div>
            <div className="absolute inset-0 bg-amber-600 translate-y-full group-hover:translate-y-0 transition-transform duration-700" />
          </button>
        </form>

        <div className="mt-12 text-center">
          <button onClick={onClose} className="text-[9px] font-bold uppercase tracking-[0.4em] text-slate-700 hover:text-white transition-colors">
            [ Close ]
          </button>
        </div>
      </div>
    </div>
  );
}