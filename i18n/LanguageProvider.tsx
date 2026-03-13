"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { translations, Language, Translations } from "./index";

type LanguageContextType = {
  lang: Language;
  setLang: (lang: Language) => void;
  t: Translations;
};

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
);

type Props = {
  children: ReactNode;
  defaultLang?: Language;
};

export function LanguageProvider({ children, defaultLang = "fr" }: Props) {
  const [lang, setLang] = useState<Language>(defaultLang);

  const value: LanguageContextType = {
    lang,
    setLang,
    t: translations[lang],
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguageContext() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguageContext must be used within a LanguageProvider");
  }
  return context;
}

