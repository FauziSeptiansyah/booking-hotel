"use client";
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function SplashScreen() {
  const router = useRouter();
  const [progress, setProgress] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isDone, setIsDone] = useState(false);

  // Mouse Tracker
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ 
        x: (e.clientX / window.innerWidth - 0.5) * 15, 
        y: (e.clientY / window.innerHeight - 0.5) * 15 
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Loading Logic
  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setIsDone(true);
          setTimeout(() => router.replace('/home'), 1200);
          return 100;
        }
        return prev + 1;
      });
    }, 30); // Speed nya udah gue adjust biar pas
    return () => clearInterval(timer);
  }, [router]);

  return (
    <main className="h-screen w-full bg-[#050505] flex flex-col items-center justify-center relative overflow-hidden text-white">
      
      {/* 1. GRAIN OVERLAY */}
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none z-50 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

      {/* 2. AMBIENT GLOW */}
      <div 
        className="absolute inset-0 z-0 transition-transform duration-1000 ease-out pointer-events-none"
        style={{ 
          background: `radial-gradient(circle at ${50 + mousePos.x}% ${50 + mousePos.y}%, rgba(180, 150, 80, 0.1) 0%, transparent 60%)` 
        }}
      />

      {/* 3. BRANDING - Langsung Muncul (Opacity 100) */}
      <div className={`relative z-10 transition-all duration-[1.5s] ease-out ${isDone ? 'opacity-0 scale-[1.02] blur-xl' : 'opacity-100'}`}>
        <div className="text-center space-y-8">
          <span className="text-amber-500/60 font-bold tracking-[1em] uppercase text-[9px] block">
            Establishing Serenity
          </span>
          
          <div className="relative">
             <h1 className="text-8xl md:text-[11rem] font-serif tracking-tighter leading-none italic font-light">
               L&apos;Éclat<span className="text-slate-800 not-italic">.</span>
             </h1>
          </div>
          
          <div className="flex justify-center items-center gap-10 text-slate-600 font-serif text-[10px] uppercase tracking-[0.5em] font-bold italic">
            <span className="w-10 h-[1px] bg-white/10" />
            <span className="opacity-40">Paris — Bali — Dubai</span>
            <span className="w-10 h-[1px] bg-white/10" />
          </div>
        </div>
      </div>

      {/* 4. PROGRESS BAR */}
      <div className={`absolute bottom-32 flex flex-col items-center gap-6 transition-all duration-700 ${isDone ? 'opacity-0' : 'opacity-100'}`}>
        <div className="w-48 h-[1px] bg-white/5 relative overflow-hidden">
          <div 
            className="absolute h-full bg-amber-600 transition-all duration-300" 
            style={{ width: `${progress}%` }} 
          />
        </div>
        
        <div className="h-4 overflow-hidden">
          <p className="text-[8px] font-bold uppercase tracking-[0.6em] text-slate-500 italic">
            {progress < 30 && <span className="block animate-in slide-in-from-bottom-full">Acquiring Heritage</span>}
            {progress >= 30 && progress < 70 && <span className="block animate-in slide-in-from-bottom-full">Defining Space</span>}
            {progress >= 70 && progress < 100 && <span className="block animate-in slide-in-from-bottom-full">Perfecting Details</span>}
            {progress === 100 && <span className="block animate-in slide-in-from-bottom-full text-amber-500">Welcome Home</span>}
          </p>
        </div>
      </div>

    </main>
  );
}