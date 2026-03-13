"use client";

import { LanguageProvider } from "@/i18n/LanguageProvider";
import Header from "@/components/landing/section/Header";
import Hero from "@/components/landing/section/Hero";
import Problem from "@/components/landing/section/Problem";
import Solution from "@/components/landing/section/Solution";
import Features from "@/components/landing/section/Features";
import CTA from "@/components/landing/section/CTA";
import Footer from "@/components/landing/section/Footer";

function LandingPage() {
  return (
    <LanguageProvider>
      <div className="min-h-screen">
        <Header />
        <Hero />
        <Problem />
        <Solution />
        <Features />
        <CTA />
        <Footer />
      </div>
    </LanguageProvider>
  );
}

export default LandingPage;
