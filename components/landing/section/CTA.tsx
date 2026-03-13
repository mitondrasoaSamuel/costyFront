"use client";

import { useTranslation } from "@/i18n/useTranslation";

export default function CTA() {
  const { t } = useTranslation();

  return (
    <section className="py-20 bg-primary text-white">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold mb-8">{t.landing.cta.title}</h2>
        <button className="bg-white text-primary px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition">
          {t.landing.cta.button}
        </button>
      </div>
    </section>
  );
}
