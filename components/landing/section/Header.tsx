"use client";

import { useState, useEffect } from "react";
import { useTranslation } from "@/i18n/useTranslation";
import LanguageSwitcher from "@/i18n/LanguageSwitcher";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { t } = useTranslation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const navLinks = [
    { href: "#home", label: t.landing.nav.home },
    { href: "#about", label: t.landing.nav.about },
    { href: "#explore", label: t.landing.nav.explore },
    { href: "#reviews", label: t.landing.nav.reviews },
    { href: "#faq", label: t.landing.nav.faq },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 border-none ${
        isScrolled ? "bg-white shadow-md" : "bg-transparent"
      }`}
    >
      <nav className="navbar-padding border-0">
        <div className="container">
          <div className="flex items-center justify-between h-full">
            {/* Logo */}
            <div className="navbar-header">
              <a href="#" className="navbar-brand brand">
                <img
                  src="https://demo.tutsflow.com/foodera/images/logo.png"
                  alt="logo"
                />
              </a>
            </div>

            {/* Menu Toggle Button (Mobile) */}
            <button
              type="button"
              className="md:hidden relative p-2 bg-transparent border-none rounded group focus:outline-none"
              onClick={toggleMenu}
              aria-expanded={isMenuOpen}
              aria-label="Toggle navigation"
            >
              <div className="flex flex-col gap-[4px] items-end justify-center w-[20px]">
                <span
                  className={`block w-full h-[1px] bg-black transition-all duration-300 ${
                    isMenuOpen ? "rotate-45 translate-y-[5px]" : ""
                  }`}
                ></span>
                <span
                  className={`block w-[16px] h-[1px] bg-black transition-all duration-300 group-hover:w-full ${
                    isMenuOpen ? "opacity-0" : ""
                  }`}
                ></span>
                <span
                  className={`block w-full h-[1px] bg-black transition-all duration-300 ${
                    isMenuOpen ? "-rotate-45 -translate-y-[5px]" : ""
                  }`}
                ></span>
              </div>
            </button>

            {/* Main Navigation (Desktop) */}
            <div className="hidden md:flex items-center space-x-1">
              <ul className="flex items-center m-0 p-0 list-none font-roboto">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      className="navbar-nav-link block pt-[40px] pb-[35px] px-[12px] leading-[1.6] text-primary font-bold hover:text-primary transition-colors scroll-smooth"
                      href={link.href}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
                <li className="ml-[10px]">
                  <a
                    href="tel:1800789123"
                    className="navbar-phone-btn inline-block bg-primary text-white border-[3px] border-primary py-[7px] px-[18px] font-extrabold tracking-[0.2px] hover:bg-transparent hover:text-primary transition-all no-underline"
                  >
                    {t.common.phone}
                  </a>
                </li>
              </ul>

              {/* Language Switcher */}
              <LanguageSwitcher />
            </div>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        <div
          className={`${
            isMenuOpen
              ? "max-h-[500px] opacity-100"
              : "max-h-0 opacity-0 overflow-hidden"
          } md:hidden absolute top-[58px] left-0 w-full bg-white transition-all duration-300 ease-in-out font-roboto`}
        >
          <ul className="flex flex-col list-none m-0 p-0 pb-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  className="block py-[12px] px-[30px] text-[12px] font-bold text-primary hover:bg-black/20 uppercase transition-colors"
                  href={link.href}
                  onClick={toggleMenu}
                >
                  {link.label}
                </a>
              </li>
            ))}
            {/* Language Switcher Mobile */}
            <li className="px-[30px] py-[12px]">
              <LanguageSwitcher />
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
