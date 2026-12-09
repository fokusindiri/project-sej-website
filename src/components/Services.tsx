"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Compass,
  Sofa,
  HardHat,
  ClipboardCheck,
  ArrowUpRight,
  Info,
} from "lucide-react";
import { buildWhatsAppLink } from "@/config/siteAssets";

const SERVICES_LIST = [
  {
    title: "Architecture Design",
    description:
      "Desain arsitektur yang menggabungkan estetika, fungsi, dan kebutuhan pengguna.",
    icon: Compass,
    waMessage:
      "Halo Project SEJ, saya ingin konsultasi mengenai layanan Architecture Design.",
  },
  {
    title: "Interior Design",
    description:
      "Perencanaan interior yang nyaman, fungsional, dan memiliki karakter.",
    icon: Sofa,
    waMessage:
      "Halo Project SEJ, saya ingin konsultasi mengenai layanan Interior Design.",
  },
  {
    title: "Construction & Building",
    description:
      "Jasa pembangunan dan konstruksi bangunan dengan pengerjaan profesional.",
    icon: HardHat,
    waMessage:
      "Halo Project SEJ, saya ingin konsultasi mengenai layanan Construction & Building.",
  },
  {
    title: "Construction Consultant",
    description:
      "Konsultasi dan pendampingan pembangunan untuk membantu klien merencanakan proyek secara tepat.",
    icon: ClipboardCheck,
    waMessage:
      "Halo Project SEJ, saya ingin konsultasi mengenai layanan Construction Consultant.",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 lg:py-28 bg-brand-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto text-center"
        >
          <span className="inline-block px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-brand-primary text-xs font-bold uppercase tracking-wider">
            Layanan Kami
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-brand-dark tracking-tight">
            Solusi Terpadu dari Perencanaan Hingga Konstruksi
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            Setiap tahapan dirancang dan dikerjakan secara terukur untuk
            memastikan hasil bangunan sesuai kebutuhan dan visi Anda.
          </p>
        </motion.div>

        {/* 4 Service Cards */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES_LIST.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group bg-white rounded-2xl p-7 border border-slate-200/80 shadow-soft hover:shadow-elevated hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-13 h-13 w-12 h-12 rounded-xl bg-brand-primary/10 text-brand-primary group-hover:bg-brand-primary group-hover:text-white flex items-center justify-center transition-colors duration-300">
                    <IconComponent className="w-6 h-6" />
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-brand-dark group-hover:text-brand-primary transition-colors">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="mt-7 pt-4 border-t border-slate-100">
                  <a
                    href={buildWhatsAppLink(service.waMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-secondary group-hover:text-brand-accent transition-colors"
                  >
                    <span>Konsultasi Layanan</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Design Pricing Info Banner (Exact per PRD) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.55, delay: 0.2 }}
          className="mt-12 bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/90 shadow-soft flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
        >
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-brand-accent/10 text-brand-accent flex items-center justify-center shrink-0 mt-0.5">
              <Info className="w-5 h-5" />
            </div>
            <div>
              <p className="text-lg font-extrabold text-brand-dark">
                Harga desain mulai dari Rp50.000–Rp150.000.
              </p>
              <p className="mt-1 text-sm text-slate-600">
                Hubungi tim kami melalui WhatsApp untuk berdiskusi mengenai
                kebutuhan proyek dan mendapatkan estimasi yang sesuai dengan
                rencana bangunan Anda.
              </p>
            </div>
          </div>

          <a
            href={buildWhatsAppLink(
              "Halo Project SEJ, saya ingin berkonsultasi mengenai harga desain dan perencanaan proyek saya."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold bg-brand-primary text-white hover:bg-brand-secondary transition-colors shadow-sm"
          >
            <span>Konsultasi Harga via WhatsApp</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
