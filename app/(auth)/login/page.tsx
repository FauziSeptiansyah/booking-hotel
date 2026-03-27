"use client";
import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Eye, EyeOff } from "lucide-react";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <form className="space-y-10">
      <div className="space-y-3 group">
        <label className="text-[9px] font-bold uppercase tracking-[0.3em] text-slate-600 group-focus-within:text-amber-500 transition-colors">
          Email Address
        </label>
        <input 
          type="email" 
          required 
          className="w-full bg-transparent border-b border-white/5 py-3 text-white focus:outline-none focus:border-amber-500 transition-all font-serif italic tracking-wide text-sm" 
          placeholder="identity@leclat.com" 
        />
      </div>

      <div className="space-y-3 group">
        <div className="flex justify-between items-center">
          <label className="text-[9px] font-bold uppercase tracking-[0.3em] text-slate-600 group-focus-within:text-amber-500 transition-colors">
            Password
          </label>
          <button type="button" className="text-[8px] uppercase tracking-widest text-slate-700 hover:text-amber-500 transition-colors">Forgot?</button>
        </div>
        
        {/* INPUT PASSWORD DENGAN ICON MATA */}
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

      <div className="pt-6 space-y-6">
        <button className="w-full py-6 bg-white text-black text-[10px] font-bold uppercase tracking-[0.5em] hover:bg-amber-600 hover:text-white transition-all duration-700 flex items-center justify-center gap-4 group">
          Access Account <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform" />
        </button>
        
        <p className="text-center text-slate-500 text-[9px] tracking-[0.3em] uppercase">
          New Resident? <Link href="/regist" className="text-white hover:text-amber-500 transition-all font-bold border-b border-white/10 hover:border-amber-500 pb-1">Create Account</Link>
        </p>
      </div>
    </form>
  );
}