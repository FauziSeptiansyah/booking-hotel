import type { Metadata } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import { Toaster } from "sonner";
import { AuthProvider } from "@/src/providers/AuthProvider";
import { LanguageProvider } from "@/src/context/LanguageContext";
import "./globals.css";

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
        <LanguageProvider>
          <AuthProvider>
            <div className="relative min-h-screen">
              {children}
            </div>
            <Toaster
              theme="dark"
              position="top-center"
              toastOptions={{
                style: {
                  background: "#0a0a0a",
                  border: "1px solid rgba(255,255,255,0.08)",
                  color: "#fff",
                },
              }}
            />
          </AuthProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}