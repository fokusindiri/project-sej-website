
"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, PhoneCall } from "lucide-react";
import {
  SITE_ASSETS,
  COMPANY_INFO,
  buildWhatsAppLink,
} from "@/config/siteAssets";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = () => {
    setIsMobileOpen(false);
  };

  const whatsappLink = buildWhatsAppLink(
    "Halo Project SEJ, saya ingin mendapatkan konsultasi gratis terkait proyek bangunan saya."
  );

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-soft border-b border-slate-200/80 py-3"
          : "bg-brand-primary/85 backdrop-blur-sm py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">

        {/* BRAND LOGO + COMPANY NAME */}
        <a
          href="#home"
          onClick={handleLinkClick}
          className="flex items-center gap-3 group focus:outline-none"
          aria-label="Project SEJ Home"
        >
          {/* Custom Logo */}
          <img
            src={SITE_ASSETS.logoUrl || "/images/logo-sej.png"}
            alt={SITE_ASSETS.logoAlt || "Logo Project SEJ"}
            className="h-10 w-10 md:h-12 md:w-12 rounded-xl object-contain transition-transform duration-300 group-hover:scale-105"
          />

          {/* Company Name - Tetap Dipertahankan */}
          <div className="flex flex-col">
            <span
              className={`text-lg md:text-xl font-extrabold tracking-tight leading-none transition-colors ${
                isScrolled ? "text-brand-primary" : "text-white"
              }`}
            >
              PROJECT <span className="text-brand-accent">SEJ</span>
            </span>

            <span
              className={`text-[9px] md:text-[10px] font-medium tracking-widest uppercase mt-1.5 transition-colors ${
                isScrolled ? "text-slate-500" : "text-slate-200"
              }`}
            >
              Est. {COMPANY_INFO.establishedYear}
            </span>
          </div>
        </a>

        {/* DESKTOP NAVIGATION */}
        <nav
          className="hidden md:flex items-center gap-8"
          aria-label="Main Navigation"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`text-sm font-semibold transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-brand-accent after:transition-all hover:after:w-full ${
                isScrolled
                  ? "text-brand-dark hover:text-brand-primary"
                  : "text-white/90 hover:text-white"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* DESKTOP CTA */}
        <div className="hidden md:flex items-center">
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-brand-accent text-white hover:bg-[#bf2834] transition-all duration-200 shadow-sm hover:shadow-md"
          >
            <PhoneCall className="w-4 h-4" />
            <span>Konsultasi Gratis</span>
          </a>
        </div>

        {/* MOBILE HAMBURGER BUTTON */}
        <button
          type="button"
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          aria-label={isMobileOpen ? "Tutup menu" : "Buka menu"}
          aria-expanded={isMobileOpen}
          className={`md:hidden p-2 rounded-lg transition-colors ${
            isScrolled
              ? "text-brand-primary hover:bg-slate-100"
              : "text-white hover:bg-white/10"
          }`}
        >
          {isMobileOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>

      {/* MOBILE DROPDOWN MENU */}
      {isMobileOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 shadow-elevated px-4 pt-3 pb-6 space-y-2">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={handleLinkClick}
              className="block px-3 py-2.5 rounded-lg text-base font-semibold text-brand-dark hover:bg-brand-light hover:text-brand-primary transition-colors"
            >
              {item.label}
            </a>
          ))}

          <div className="pt-3 border-t border-slate-100">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleLinkClick}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold bg-brand-accent text-white hover:bg-[#bf2834] transition-colors"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Konsultasi Gratis</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
