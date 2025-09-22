
"use client";

import React, { createContext, useState, useEffect, useCallback } from "react";
import en from "@/locales/en.json";
import hi from "@/locales/hi.json";
import mr from "@/locales/mr.json";
import es from "@/locales/es.json";
import fr from "@/locales/fr.json";
import bn from "@/locales/bn.json";
import ta from "@/locales/ta.json";
import te from "@/locales/te.json";

type Translations = typeof en;
export type Language = "en" | "hi" | "mr" | "es" | "fr" | "bn" | "ta" | "te";

export const languages: { code: Language; name: string }[] = [
    { code: 'en', name: 'English' },
    { code: 'hi', name: 'हिन्दी' }, // Hindi
    { code: 'mr', name: 'मराठी' }, // Marathi
    { code: 'bn', name: 'বাংলা' }, // Bengali
    { code: 'ta', name: 'தமிழ்' }, // Tamil
    { code: 'te', name: 'తెలుగు' }, // Telugu
    { code: 'es', name: 'Español' }, // Spanish
    { code: 'fr', name: 'Français' }, // French
];

interface TranslationContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: keyof Translations, fallback?: string) => string;
}

export const TranslationContext = createContext<TranslationContextType | undefined>(undefined);

const translations: Record<Language, Translations> = { en, hi, mr, es, fr, bn, ta, te };

export const TranslationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>("en");
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const browserLang = navigator.language.split("-")[0] as Language;
    if (languages.some(l => l.code === browserLang)) {
      setLanguage(browserLang);
    }
  }, []);

  const t = useCallback((key: keyof Translations, fallback?: string): string => {
      return translations[language]?.[key] || fallback || key;
    },
    [language]
  );
  
  const value = {
    language: isMounted ? language : 'en',
    setLanguage,
    t
  }

  if (!isMounted) {
    return null;
  }

  return (
    <TranslationContext.Provider value={value}>
      {children}
    </TranslationContext.Provider>
  );
};
