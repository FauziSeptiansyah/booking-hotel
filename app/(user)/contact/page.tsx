"use client";
import React, { useState } from "react";
import {
  Instagram,
  Facebook,
  Twitter,
  Phone,
  MapPin,
  MessageCircle,
  Send,
  ArrowUpRight,
  ArrowLeft,
  Loader2,
  CheckCircle2
} from "lucide-react";
import Link from "next/link";
import { seedContactPage } from "@/src/data/seed";
import { submitContactMessage } from "@/src/features/contact/api/contact.api";
import { useLanguage } from "@/src/context/LanguageContext";
import { pickLocale } from "@/src/lib/locale.helper";

export default function ContactPage() {

  const { hero, contactMethods, socialLinks, map } = seedContactPage;
  const { lang, dict } = useLanguage();
  const heroHeadline = pickLocale(lang, hero.headlineId, hero.headlineEn);
  const heroSubheadline = pickLocale(lang, hero.subheadlineId ?? "", hero.subheadlineEn ?? "");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await submitContactMessage({ name, email, message });
      setIsSubmitted(true);
      setName("");
      setEmail("");
      setMessage("");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="bg-[#050505] min-h-screen text-white selection:bg-amber-500/30 overflow-x-hidden">
      
      {/* --- 01. AMBIENT GHOST LAYER --- */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[20%] right-[-5%] w-[30%] h-[30%] bg-amber-500/[0.03] blur-[150px] rounded-full" />
        <span className="absolute bottom-10 left-10 text-[20vw] font-serif italic text-white/[0.01] leading-none uppercase select-none">
          {heroHeadline}
        </span>
      </div>

      <section className="relative z-10 pt-44 pb-40 px-6 md:px-12 max-w-[1600px] mx-auto">

        <div className="mb-16">
          <Link href="/" className="group inline-flex items-center gap-4 text-[9px] font-bold uppercase tracking-[0.5em] text-slate-500 hover:text-amber-500 transition-all">
            <ArrowLeft size={14} className="group-hover:-translate-x-2 transition-transform" />
            {dict.contact.backToSanctuary}
          </Link>
        </div>

        <div className="mb-32 relative">
          <p className="text-amber-500 font-bold tracking-[1em] uppercase text-[9px] mb-4 pl-2">
            {dict.contact.eyebrow}
          </p>
          <h1 className="text-7xl md:text-[120px] font-serif leading-[0.8] tracking-tighter">
            {heroHeadline} <br />
            <span className="italic text-slate-800 ml-20 md:ml-40">
              {heroSubheadline}
            </span>
          </h1>
        </div>

        <div className="grid lg:grid-cols-12 gap-24 items-start">
          
          {/* LEFT COLUMN */}
          <div className="lg:col-span-4 space-y-24">
            
            <div className="space-y-12">
              <div className="space-y-10">
                {contactMethods.map((item) => {

                  const icon =
                    item.type === "phone" ? <Phone size={14}/> :
                    item.type === "whatsapp" ? <MessageCircle size={14}/> :
                    <MapPin size={14}/>;

                  return (
                    <a 
                      key={item.id} 
                      href={item.url ?? "#"} 
                      className="group block border-l border-white/5 pl-8 hover:border-amber-500/50 transition-all duration-700"
                    >
                      <p className="text-[8px] uppercase tracking-[0.5em] text-slate-700 group-hover:text-amber-500 transition-colors mb-2 italic flex items-center gap-2">
                        {icon} {pickLocale(lang, item.labelId, item.labelEn)}
                      </p>
                      <div className="flex items-center gap-3">
                          <span className="text-lg font-serif italic text-white/80 group-hover:text-white transition-colors">
                            {item.value}
                          </span>
                          {item.url && (
                            <ArrowUpRight size={12} className="text-slate-800 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                          )}
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="space-y-10">
              <p className="text-[9px] font-bold uppercase tracking-[0.8em] text-slate-800">
                {dict.contact.socialChannels}
              </p>
              <div className="flex flex-wrap gap-8">
                {socialLinks.map((social) => {

                  const icon =
                    social.platform === "Instagram" ? <Instagram size={18}/> :
                    social.platform === "X" ? <Twitter size={18}/> :
                    <Facebook size={18}/>;

                  return (
                    <a 
                      key={social.platform} 
                      href={social.url} 
                      className="text-slate-600 hover:text-amber-500 transition-colors duration-500"
                    >
                      {icon}
                    </a>
                  );
                })}
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN (FORM TIDAK DIUBAH) */}
          <div className="lg:col-span-8">
            <div className="relative group">
              <div className="absolute -inset-8 border border-white/[0.02] pointer-events-none group-hover:border-white/[0.05] transition-colors duration-1000" />
              
              <div className="relative bg-white/[0.01] backdrop-blur-3xl p-12 md:p-20 border border-white/5">
                {isSubmitted ? (
                  <div className="flex flex-col items-center justify-center text-center gap-6 py-20">
                    <CheckCircle2 className="text-amber-500" size={36} />
                    <p className="font-serif italic text-2xl text-white">{dict.contact.form.receivedTitle}</p>
                    <p className="text-slate-500 text-sm max-w-sm">{dict.contact.form.receivedBody}</p>
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="text-[9px] font-bold uppercase tracking-[0.4em] text-amber-500 border-b border-amber-500/30 pb-1"
                    >
                      {dict.contact.form.sendAnother}
                    </button>
                  </div>
                ) : (
                  <form className="space-y-16" onSubmit={handleSubmit}>
                    <div className="grid md:grid-cols-2 gap-16">
                      <div className="relative group/input">
                        <label className="text-[9px] uppercase tracking-[0.4em] text-slate-700 group-focus-within/input:text-amber-500 transition-colors">{dict.contact.form.yourIdentity}</label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder={dict.contact.form.namePlaceholder}
                          className="w-full bg-transparent border-b border-white/5 py-4 text-xl font-serif italic text-white focus:outline-none focus:border-amber-500 transition-all placeholder:text-white/5"
                        />
                      </div>
                      <div className="relative group/input">
                        <label className="text-[9px] uppercase tracking-[0.4em] text-slate-700 group-focus-within/input:text-amber-500 transition-colors">{dict.contact.form.digitalMail}</label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="email@example.com"
                          className="w-full bg-transparent border-b border-white/5 py-4 text-xl font-serif italic text-white focus:outline-none focus:border-amber-500 transition-all placeholder:text-white/5"
                        />
                      </div>
                    </div>

                    <div className="relative group/input">
                      <label className="text-[9px] uppercase tracking-[0.4em] text-slate-700 group-focus-within/input:text-amber-500 transition-colors">{dict.contact.form.theMessage}</label>
                      <textarea
                        rows={4}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder={dict.contact.form.messagePlaceholder}
                        className="w-full bg-transparent border-b border-white/5 py-4 text-xl font-serif italic text-white focus:outline-none focus:border-amber-500 transition-all resize-none placeholder:text-white/5"
                      />
                    </div>

                    <div className="flex flex-col md:flex-row items-center justify-between gap-8 pt-10">
                      <p className="text-[8px] uppercase tracking-[0.4em] text-slate-700 max-w-[200px] leading-relaxed italic">
                        {dict.contact.form.consentNote}
                      </p>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="group relative px-16 py-6 bg-white overflow-hidden transition-all duration-500 hover:bg-amber-600 w-full md:w-auto disabled:opacity-60"
                      >
                        <span className="relative z-10 text-black group-hover:text-white text-[10px] font-bold uppercase tracking-[0.6em] flex items-center justify-center gap-4">
                          {isSubmitting ? (
                            <Loader2 className="animate-spin" size={14} />
                          ) : (
                            <>
                              {dict.contact.form.submitInquiry} <Send size={14} className="group-hover:translate-x-2 group-hover:-translate-y-1 transition-transform" />
                            </>
                          )}
                        </span>
                        <div className="absolute inset-0 translate-y-full group-hover:translate-y-0 bg-amber-600 transition-transform duration-500" />
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>

            {/* MAP */}
            <div className="mt-24 space-y-6">
               <div className="flex justify-between items-end">
                  <p className="text-[9px] font-bold uppercase tracking-[0.8em] text-slate-800 italic">
                    {pickLocale(lang, map.titleId, map.titleEn)}
                  </p>
                  <p className="text-[10px] text-slate-500 font-serif italic">
                    {map.latitude}, {map.longitude}
                  </p>
               </div>
               <div className="w-full h-[350px] border border-white/5 grayscale invert opacity-20 hover:opacity-60 transition-all duration-1000 relative">
                  <iframe 
                    src={map.embedUrl}
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen={true} 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                  <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#050505] via-transparent to-transparent" />
               </div>
            </div>
          </div>

        </div>
      </section>
    </main>
  );
}
