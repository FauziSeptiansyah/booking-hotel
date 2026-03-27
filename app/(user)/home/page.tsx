import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import { rooms, services, promotions } from "@/src/data/data";
import HeroBanner from "@/src/components/HeroBanner";
import ServiceGrid from "@/src/components/ServiceGrid";
import Promotion from "@/src/components/Promotion";
import TestimonialSlider from "@/src/components/TestimonialSlider";

export default function Home() {
  // Find the most booked room
  const mostBookedRoom = rooms.reduce((prev, current) => {
    return prev.totalBookings > current.totalBookings ? prev : current;
  });

  return (
    <main className="bg-[#050505] text-white selection:bg-amber-500/30">
      {/* --- 01. HERO: THE ENTRANCE --- */}
      <HeroBanner />

      {/* --- 02. HIGHLIGHT: THE SILENT SUITE (Asymmetric) --- */}
      <section className="py-60 relative px-6 md:px-20 lg:px-40">
        <div className="max-w-[1400px] mx-auto grid lg:grid-cols-12 gap-24 items-center">
          <div className="lg:col-span-7 relative group">
            {/* Image Frame with Floating Effect */}
            <div className="relative aspect-[16/10] overflow-hidden grayscale hover:grayscale-0 transition-all duration-[2.5s] ease-in-out shadow-2xl">
              <img
                src={mostBookedRoom.gallery[0].url}
                className="w-full h-full object-cover transition-transform duration-[4s] group-hover:scale-105"
                alt={mostBookedRoom.gallery[0].alt}
              />
            </div>
            {/* Ghost Text behind Image */}
            <span className="absolute -top-20 -right-10 text-[180px] font-serif italic text-white/[0.02] select-none pointer-events-none uppercase">
              {mostBookedRoom.name}
            </span>
          </div>

          <div className="lg:col-span-5 space-y-12">
            <div className="space-y-4">
              <h2 className="text-5xl font-serif italic leading-tight">
                The{" "}
                <span className="not-italic text-slate-700">
                  {mostBookedRoom.name}
                </span>{" "}
                <br /> {mostBookedRoom.type} Reserve.
              </h2>
              <div className="w-12 h-[1px] bg-amber-500/50" />
            </div>
            <p className="text-slate-500 text-lg font-light leading-relaxed font-serif italic">
              {mostBookedRoom.description}
            </p>
            <button className="inline-flex items-center gap-6 group">
              <span className="text-[10px] font-bold uppercase tracking-[0.6em] text-white/40 group-hover:text-amber-500 transition-colors">
                Enter The Space
              </span>
              <Link
                href={`/rooms/${mostBookedRoom.slug}`}
                className="w-10 h-10 rounded-full border border-white/5 flex items-center justify-center group-hover:border-amber-500 transition-all"
              >
                <ArrowRight
                  size={14}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Link>
            </button>
          </div>
        </div>
      </section>

      {/* --- 03. EXPERIENCE: THE GHOST CURATION (Typography Focus) --- */}
      <ServiceGrid />

      {/* --- 04. PROMO: THE PRIVILEGE (Floating Overlay) --- */}
      <Promotion />

      {/* --- 05. TESTIMONIAL: THE ECHOES --- */}
      <TestimonialSlider />
    </main>
  );
}
