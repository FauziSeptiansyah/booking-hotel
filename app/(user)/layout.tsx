"use client";
import React from "react";
import Navbar from "@/src/components/navigation/Navbar";
import Footer from "@/src/components/navigation/Footer";

export default function UserLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen bg-[#050505] selection:bg-amber-500/30 selection:text-white">
      <Navbar />

      <main className="flex-grow">
        {children}
      </main>

      <Footer />
    </div>
  );
}
