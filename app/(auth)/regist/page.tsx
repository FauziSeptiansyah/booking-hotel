"use client";
import React, { useState } from "react";
import Link from "next/link";
import { Shield, Eye, EyeOff } from "lucide-react";

export default function RegistPage() {
  // State terpisah biar lebih rapi kontrolnya
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <form className="space-y-10">
      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-3 group">
          <label className="text-[9px] font-bold uppercase tracking-[0.3em] text-slate-600 group-focus-within:text-amber-500 transition-colors">First Name</label>
          <input 
            type="text" 
            required 
            className="w-full bg-transparent border-b border-white/5 py-3 text-white focus:outline-none focus:border-amber-500 transition-all font-serif italic text-sm" 
          />
        </div>
        <div className="space-y-3 group">
          <label className="text-[9px] font-bold uppercase tracking-[0.3em] text-slate-600 group-focus-within:text-amber-500 transition-colors">Last Name</label>
          <input 
            type="text" 
            required 
            className="w-full bg-transparent border-b border-white/5 py-3 text-white focus:outline-none focus:border-amber-500 transition-all font-serif italic text-sm" 
          />
        </div>
      </div>

      <div className="space-y-3 group">
        <label className="text-[9px] font-bold uppercase tracking-[0.3em] text-slate-600 group-focus-within:text-amber-500 transition-colors">Email Address</label>
        <input 
          type="email" 
          required 
          className="w-full bg-transparent border-b border-white/5 py-3 text-white focus:outline-none focus:border-amber-500 transition-all font-serif italic text-sm" 
        />
      </div>

      {/* FIELD: PASSWORD */}
      <div className="space-y-3 group">
        <div className="flex justify-between items-center">
          <label className="text-[9px] font-bold uppercase tracking-[0.3em] text-slate-600 group-focus-within:text-amber-500 transition-colors">
            Password
          </label>
        </div>
        
        <div className="relative flex items-center">
          <input 
            type={showPassword ? "text" : "password"} 
            required 
            className="w-full bg-transparent border-b border-white/5 py-3 pr-10 text-white focus:outline-none focus:border-amber-500 transition-all font-serif italic tracking-wide text-sm" 
            placeholder="••••••••" 
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-0 text-slate-700 hover:text-amber-500 transition-colors focus:outline-none"
          >
            {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
          </button>
        </div>
      </div>

      {/* FIELD: RE-PASSWORD */}
      <div className="space-y-3 group">
        <div className="flex justify-between items-center">
          <label className="text-[9px] font-bold uppercase tracking-[0.3em] text-slate-600 group-focus-within:text-amber-500 transition-colors">
            Re-Password
          </label>
        </div>
        
        <div className="relative flex items-center">
          <input 
            type={showConfirmPassword ? "text" : "password"} 
            required 
            className="w-full bg-transparent border-b border-white/5 py-3 pr-10 text-white focus:outline-none focus:border-amber-500 transition-all font-serif italic tracking-wide text-sm" 
            placeholder="••••••••" 
          />
          <button
            type="button"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="absolute right-0 text-slate-700 hover:text-amber-500 transition-colors focus:outline-none"
          >
            {showConfirmPassword ? <EyeOff size={14} /> : <Eye size={14} />}
          </button>
        </div>
      </div>

      <div className="pt-6 space-y-6">
        <button className="w-full py-6 bg-white text-black text-[10px] font-bold uppercase tracking-[0.5em] hover:bg-amber-600 hover:text-white transition-all duration-700 flex items-center justify-center gap-4 group border-none">
          Begin Journey <Shield size={14} />
        </button>
        
        <p className="text-center text-slate-500 text-[9px] tracking-[0.3em] uppercase">
          Already a Member? <Link href="/login" className="text-white hover:text-amber-500 transition-all font-bold border-b border-white/10 hover:border-amber-500 pb-1">Sign In</Link>
        </p>
      </div>
    </form>
  );
}