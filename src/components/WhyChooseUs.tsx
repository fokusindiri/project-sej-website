"use client";

import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import { SITE_ASSETS, COMPANY_INFO } from "@/config/siteAssets";

const ADVANTAGES = [
  {
    title: "Berpengalaman sejak 1997",
    detail:
      "Rekam jejak panjang lebih dari dua dekade sejak era PT. Surya Endar Jaya hingga Project SEJ.",
  },
  {
    title: "Lebih dari 250 bangunan telah dibangun",
    detail:
      "Portofolio nyata mencakup beragam proyek hunian, bangunan komersial, hingga konstruksi struktural.",
  },
  {
    title: "Profesional dan bertanggung jawab",
    detail:
      "Standar pengerjaan terukur dengan pengawasan teknis dan komitmen penyelesaian tepat sasaran.",
  },
  {
    title: "Amanah dan mengutamakan kepercayaan",
    detail:
      "Transparansi komunikasi dan integritas tinggi dalam menjaga setiap kepercayaan klien.",
  },
  {
    title: "Layanan desain hingga konsultasi pembangunan",
    detail:
      "Pendampingan menyeluruh mulai dari konsep arsitektur, interior, konstruksi, hingga konsultasi proyek.",
  },
  {
    title: "Memahami kebutuhan klien",
    detail:
      "Setiap solusi dirancang menyesuaikan karakter, fungsi ruang, serta tujuan pemilik bangunan.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 lg:py-28 bg-brand-primary text-white relative overflow-hidden">
      {/* Decorative Subtle Gradient */}
      <div
        className="absolute top-0 right-0 w-1/2 h-full opacity-15 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at top right, #245A9A 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-sky-200 text-xs font-bold uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4 text-brand-accent" />
              <span>Keunggulan Kami</span>
            </span>

            <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight text-white">
              Mengapa Memilih Project SEJ?
            </h2>

            <p className="mt-4 text-slate-200 text-base leading-relaxed">
              Kami memadukan pengalaman lapangan sejak {COMPANY_INFO.establishedYear}{" "}
              dengan pendekatan desain modern agar setiap proyek berjalan
              terarah, aman, dan bernilai jangka panjang.
            </p>

            {/* Editorial Image Card */}
            <div className="mt-8 rounded-2xl overflow-hidden border border-white/15 shadow-xl aspect-[16/10]">
              <img
                src={SITE_ASSETS.whyChooseUsImage}
                alt={SITE_ASSETS.whyChooseUsImageAlt}
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Right White Editorial Cards Grid */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
            {ADVANTAGES.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="bg-white text-brand-dark rounded-2xl p-6 shadow-lg border border-white/10"
              >
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-brand-primary/10 text-brand-primary flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 className="w-5 h-5 text-brand-accent" />
                  </div>
                  <div>
                    <h3 className="text-base font-extrabold text-brand-dark leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
