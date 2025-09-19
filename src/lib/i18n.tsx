"use client";

import React, { createContext, useState, useEffect, useCallback } from "react";
import en from "@/locales/en.json";
import hi from "@/locales/hi.json";
import mr from "@/locales/mr.json";

type Translations = typeof en;
type Language = "en" | "hi" | "mr";

interface TranslationContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: keyof Translations, fallback?: string) => string;
}

export const TranslationContext = createContext<TranslationContextType | undefined>(undefined);

const translations: Record<Language, Translations> = { en, hi, mr };

export const TranslationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>("en");

  useEffect(() => {
    const browserLang = navigator.language.split("-")[0];
    if (browserLang === "hi" || browserLang === "mr") {
      setLanguage(browserLang);
    }
  }, []);

  const t = useCallback((key: keyof Translations, fallback?: string): string => {
      return translations[language][key] || fallback || key;
    },
    [language]
  );

  return (
    <TranslationContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </TranslationContext.Provider>
  );
};
    