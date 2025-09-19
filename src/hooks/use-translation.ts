"use client";

import { useContext } from "react";
import { TranslationContext } from "@/lib/i18n";

export const useTranslation = () => {
  const context = useContext(TranslationContext);
  if (context === undefined) {
    throw new Error("useTranslation must be used within a TranslationProvider");
  }
  return context;
};
