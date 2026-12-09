"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  MessageSquare,
  PenTool,
  Building,
  KeyRound,
} from "lucide-react";

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Consultation",
    description: "Diskusi kebutuhan dan konsep proyek.",
    icon: MessageSquare,
  },
  {
    step: "02",
    title: "Planning & Design",
    description: "Perencanaan dan desain bangunan.",
    icon: PenTool,
  },
  {
    step: "03",
    title: "Development",
    description: "Pelaksanaan pembangunan.",
    icon: Building,
  },
  {
    step: "04",
    title: "Final Handover",
    description: "Penyelesaian dan serah terima proyek.",
    icon: KeyRound,
  },
];

export default function WorkProcess() {
  return (
    <section className="py-20 lg:py-28 bg-brand-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto text-center"
        >
          <span className="inline-block px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-brand-primary text-xs font-bold uppercase tracking-wider">
            Tahapan Kerja
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-brand-dark tracking-tight">
            Alur Kerja Terstruktur & Transparan
          </h2>
          <p className="mt-4 text-base text-slate-600">
            Empat langkah sistematis dari diskusi awal hingga bangunan siap
            diserahterimakan.
          </p>
        </motion.div>

        {/* Timeline: Horizontal on Desktop, Vertical on Mobile */}
        <div className="mt-16 relative">
          {/* Horizontal Connector Line (Desktop) */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-11 left-[12%] right-[12%] h-0.5 bg-slate-300"
          />

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 relative">
            {PROCESS_STEPS.map((item, index) => {
              const IconComponent = item.icon;
              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.12 }}
                  className="relative flex lg:flex-col items-start lg:items-center lg:text-center gap-5 lg:gap-0"
                >
                  {/* Vertical Connector Line (Mobile) */}
                  {index < PROCESS_STEPS.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="lg:hidden absolute left-7 top-16 bottom-[-2rem] w-0.5 bg-slate-300"
                    />
                  )}

                  {/* Step Circle & Badge */}
                  <div className="relative z-10 shrink-0">
                    <div className="w-14 h-14 lg:w-22 lg:h-22 lg:w-20 lg:h-20 rounded-2xl bg-white border-2 border-brand-primary text-brand-primary shadow-soft flex items-center justify-center">
                      <IconComponent className="w-6 h-6 lg:w-8 lg:h-8" />
                    </div>
                    <span className="absolute -top-2.5 -right-2.5 px-2 py-0.5 rounded-md bg-brand-accent text-white text-xs font-extrabold shadow-sm">
                      {item.step}
                    </span>
                  </div>

                  {/* Step Card Content */}
                  <div className="lg:mt-6 bg-white rounded-2xl p-6 border border-slate-200/80 shadow-soft w-full">
                    <h3 className="text-lg font-extrabold text-brand-dark">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
