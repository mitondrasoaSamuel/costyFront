"use client";

import { useLanguageContext } from "./LanguageProvider";

export function useTranslation() {
  const { lang, setLang, t } = useLanguageContext();

  return {
    lang,
    setLang,
    t,
  };
}

