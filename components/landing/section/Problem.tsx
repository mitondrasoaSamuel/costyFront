"use client";

import { useTranslation } from "@/i18n/useTranslation";

export default function Problem() {
  const { t } = useTranslation();

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold mb-4">{t.landing.problem.title}</h2>
        <p className="text-xl text-gray-600">{t.landing.problem.subtitle}</p>
      </div>
    </section>
  );
}
