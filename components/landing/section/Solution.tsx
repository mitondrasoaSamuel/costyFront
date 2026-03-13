"use client";

import { useTranslation } from "@/i18n/useTranslation";

export default function Solution() {
  const { t } = useTranslation();

  return (
    <section className="py-20">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold mb-4">{t.landing.solution.title}</h2>
        <p className="text-xl text-gray-600">{t.landing.solution.subtitle}</p>
      </div>
    </section>
  );
}
