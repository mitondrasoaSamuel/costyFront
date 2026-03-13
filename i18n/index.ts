import { fr } from "./locales/fr";
import { en } from "./locales/en";

export const translations = {
  fr,
  en,
};

export type Language = keyof typeof translations;
export type Translations = typeof translations.fr;

export { fr, en };

