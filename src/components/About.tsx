"use client";

import React from "react";
import { motion } from "framer-motion";
import { UserCheck, History, Compass } from "lucide-react";
import { SITE_ASSETS, COMPANY_INFO } from "@/config/siteAssets";

export default function About() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Visual Column */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-elevated border border-slate-200/70 aspect-[4/3]">
              <img
                src={SITE_ASSETS.aboutImage}
                alt={SITE_ASSETS.aboutImageAlt}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/50 via-transparent to-transparent" />
            </div>

            {/* Founder & Legacy Floating Card */}
            <div className="mt-6 sm:mt-0 sm:absolute sm:-bottom-6 sm:right-6 bg-white rounded-xl p-5 shadow-elevated border border-slate-100 max-w-xs">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-lg bg-brand-primary/10 text-brand-primary flex items-center justify-center shrink-0">
                  <UserCheck className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Founder & Penanggung Jawab
                  </p>
                  <p className="text-base font-extrabold text-brand-dark mt-0.5">
                    {COMPANY_INFO.founder}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Narrative Column */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-light border border-slate-200 text-brand-primary text-xs font-bold uppercase tracking-wider mb-4">
              <Compass className="w-3.5 h-3.5 text-brand-accent" />
              <span>Tentang Kami</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark tracking-tight leading-tight">
              Membangun Kepercayaan, Mewujudkan Impian.
            </h2>

            <div className="mt-6 space-y-4 text-slate-600 text-base leading-relaxed">
              <p>
                Berawal dari{" "}
                <strong className="text-brand-dark font-semibold">
                  PT. Surya Endar Jaya
                </strong>{" "}
                yang berdiri sejak tahun{" "}
                <strong className="text-brand-dark font-semibold">1997</strong>,
                kami telah melalui perjalanan panjang dalam industri pembangunan
                dan konstruksi. Seiring perkembangan zaman, perjalanan tersebut
                bertransformasi menjadi{" "}
                <strong className="text-brand-primary font-semibold">
                  Project SEJ
                </strong>{" "}
                pada tahun{" "}
                <strong className="text-brand-dark font-semibold">2024</strong>.
              </p>
              <p>
                Dengan pengalaman membangun lebih dari{" "}
                <strong className="text-brand-dark font-semibold">
                  250 bangunan
                </strong>
                , kami hadir sebagai mitra profesional dalam bidang desain
                arsitektur, interior, konstruksi, dan konsultasi pembangunan.
              </p>
              <p>
                Kami percaya setiap bangunan bukan sekadar konstruksi, melainkan
                ruang yang memiliki cerita, fungsi, dan nilai bagi pemiliknya.
              </p>
            </div>

            {/* Timeline 1997 - 2024 */}
            <div className="mt-8 pt-7 border-t border-slate-200">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-primary mb-4">
                <History className="w-4 h-4 text-brand-accent" />
                <span>Perjalanan & Transformasi (1997–2024)</span>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-brand-light border border-slate-200/80">
                  <span className="inline-block px-2.5 py-0.5 rounded bg-brand-primary text-white text-xs font-bold">
                    1997
                  </span>
                  <h3 className="mt-2.5 text-sm font-bold text-brand-dark">
                    PT. Surya Endar Jaya (SEJ)
                  </h3>
                  <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                    Memulai fondasi kepercayaan di bidang jasa konstruksi dan
                    pembangunan di Makassar.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-brand-light border border-slate-200/80">
                  <span className="inline-block px-2.5 py-0.5 rounded bg-brand-accent text-white text-xs font-bold">
                    2024
                  </span>
                  <h3 className="mt-2.5 text-sm font-bold text-brand-dark">
                    Transformasi Project SEJ
                  </h3>
                  <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                    Hadir dengan wajah modern untuk layanan terpadu arsitektur,
                    interior, dan konstruksi.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
