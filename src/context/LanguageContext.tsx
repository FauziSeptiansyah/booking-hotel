"use client";
import React, { createContext, useContext, useEffect, useState } from "react";
import en from "@/dictionaries/en.json";
import id from "@/dictionaries/id.json";
import { readValue, writeValue } from "@/src/lib/local-db";

const dictionaries = { en, id };
export type Language = "en" | "id";
export type Dictionary = typeof en;

const LANGUAGE_KEY = "language";

interface LanguageContextValue {
  dict: Dictionary;
  lang: Language;
  setLang: (lang: Language) => void;
}

// Default "id": the site's primary audience is Indonesian, even though the
// original UI copy (room descriptions, marketing prose) was authored in
// English — see readme note in the PR/summary for the exact scope of what
// this dictionary covers (global chrome + auth flow) vs. what remains
// English-only content.
const LanguageContext = createContext<LanguageContextValue>({
  dict: id,
  lang: "id",
  setLang: () => {},
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>("id");

  useEffect(() => {
    setLangState(readValue<Language>(LANGUAGE_KEY, "id"));
  }, []);

  const setLang = (next: Language) => {
    setLangState(next);
    writeValue<Language>(LANGUAGE_KEY, next);
  };

  return (
    <LanguageContext.Provider value={{ dict: dictionaries[lang], lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}
