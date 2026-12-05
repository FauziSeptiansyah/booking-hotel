import type { Language } from "@/src/context/LanguageContext";

export function pickLocale(lang: Language, id: string, en: string): string {
  return lang === "id" ? id : en;
}
