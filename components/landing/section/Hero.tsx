"use client";

import { useTranslation } from "@/i18n/useTranslation";

export default function Hero() {
  const { t } = useTranslation();

  return (
    <section id="home" className="intro intro3">
      <div className="container">
        <div className="row center-content">
          <div className="col-md-5 col-sm-6">
            <h3>{t.landing.hero.title}</h3>
            <p>{t.landing.hero.subtitle}</p>
            <div className="space30"></div>
            <div className="space-x-6">
              <a href="#explore" className="btn btn-lg btn-primary page-scroll">
                {t.landing.hero.cta}{" "}
                <svg
                  className="inline-block w-4 h-4 ml-2"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z" />
                </svg>
              </a>
              <a href="#about" className="btn btn-lg btn-default page-scroll">
                {t.landing.hero.demo}{" "}
                <svg
                  className="inline-block w-4 h-4 ml-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </a>
            </div>
          </div>
          <div className="col-md-7 col-sm-6 no-padding"></div>
        </div>
      </div>
    </section>
  );
}
