"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle, Award } from "lucide-react";
import { SITE_ASSETS, COMPANY_INFO, buildWhatsAppLink } from "@/config/siteAssets";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex items-center pt-28 pb-20 overflow-hidden bg-brand-primary"
    >
      {/* Background Architectural Photo */}
      <div className="absolute inset-0 z-0">
        <img
          src={SITE_ASSETS.heroImage}
          alt={SITE_ASSETS.heroImageAlt}
          className="w-full h-full object-cover object-center scale-105"
        />
        {/* Deep Blue Architectural Gradient Overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(110deg, rgba(23, 61, 115, 0.94) 0%, rgba(23, 61, 115, 0.84) 55%, rgba(23, 32, 51, 0.72) 100%)",
          }}
        />
      </div>

      {/* Subtle Architectural Grid Accent */}
      <div
        className="absolute inset-0 z-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Content */}
          <div className="lg:col-span-8 text-white">
            {/* Floating Experience Badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-7"
            >
              <span className="w-2 h-2 rounded-full bg-brand-accent animate-pulse" />
              <Award className="w-4 h-4 text-amber-300" />
              <span className="text-xs sm:text-sm font-semibold tracking-wide text-white">
                Since {COMPANY_INFO.establishedYear} &bull;{" "}
                {COMPANY_INFO.formerCompany}
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="text-3xl sm:text-5xl lg:text-[56px] font-extrabold tracking-tight leading-[1.14] text-white"
            >
              Bangun Ruang Impian Anda Bersama{" "}
              <span className="text-white underline decoration-brand-accent decoration-4 underline-offset-8">
                Project SEJ
              </span>
            </motion.h1>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22 }}
              className="mt-6 text-lg sm:text-xl font-semibold text-sky-200 tracking-wide"
            >
              &ldquo;{COMPANY_INFO.tagline}.&rdquo;
            </motion.p>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.32 }}
              className="mt-4 text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed"
            >
              Solusi profesional untuk desain arsitektur, interior, dan
              konstruksi bangunan dengan pengalaman sejak 1997.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.42 }}
              className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
            >
              <a
                href={buildWhatsAppLink(
                  "Halo Project SEJ, saya tertarik untuk konsultasi desain dan konstruksi bangunan."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl text-base font-bold bg-brand-accent text-white hover:bg-[#bf2834] transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Konsultasi Sekarang</span>
              </a>

              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl text-base font-semibold bg-white/10 hover:bg-white text-white hover:text-brand-primary border border-white/30 backdrop-blur-sm transition-all duration-200"
              >
                <span>Lihat Portofolio</span>
                <ArrowRight className="w-5 h-5" />
              </a>
            </motion.div>
          </div>

          {/* Right Architectural Credential Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="lg:col-span-4 hidden lg:block"
          >
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-7 text-white shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/15 pb-5 mb-5">
                <div>
                  <p className="text-xs uppercase tracking-widest text-sky-200 font-semibold">
                    Track Record Teruji
                  </p>
                  <p className="text-3xl font-extrabold mt-1">Since 1997</p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-brand-accent flex items-center justify-center font-extrabold text-lg">
                  SEJ
                </div>
              </div>

              <ul className="space-y-4 text-sm text-slate-100">
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-accent mt-2 shrink-0" />
                  <span>
                    <strong className="text-white">250+ Bangunan</strong>{" "}
                    berhasil dirancang dan dibangun secara profesional.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-accent mt-2 shrink-0" />
                  <span>
                    Transformasi resmi dari{" "}
                    <strong className="text-white">
                      PT. Surya Endar Jaya
                    </strong>{" "}
                    menjadi Project SEJ (2024).
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-accent mt-2 shrink-0" />
                  <span>
                    Melayani wilayah{" "}
                    <strong className="text-white">
                      Makassar dan sekitarnya
                    </strong>{" "}
                    dengan pendampingan penuh.
                  </span>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
