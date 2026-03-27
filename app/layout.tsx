import type { Metadata } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/languange/context/LanguageContext";

// Font Sans untuk teks fungsional/kecil
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

// Font Serif untuk Heading (L'Éclat Style)
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "L'Éclat | The Private Sanctuary",
  description: "Experience transcendence in our most prestigious residences.",
  icons: {
    icon: "/favicon.ico", // Pastikan lo punya favicon yang elegan
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`
          ${inter.variable} 
          ${cormorant.variable} 
          antialiased 
          bg-[#050505] 
          text-white 
          selection:bg-amber-500/30 
          selection:text-amber-200
        `}
      >
        {/* Konten Utama */}
        <div className="relative min-h-screen">
          {/* <LanguageProvider> */}
          {children}
          {/* </LanguageProvider> */}
        </div>
      </body>
    </html>
  );
}