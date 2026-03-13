"use client";

import { useTranslation } from "@/i18n/useTranslation";

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="py-8 bg-black text-white">
      <div className="container mx-auto px-4 text-center">
        <p>{t.common.footer.copyright}</p>
      </div>
    </footer>
  );
}
