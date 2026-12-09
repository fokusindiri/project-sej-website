"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  MessageCircle,
  ExternalLink,
} from "lucide-react";
import { COMPANY_INFO, buildWhatsAppLink } from "@/config/siteAssets";

export default function Contact() {
  const [name, setName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [service, setService] = useState("Architecture Design");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formattedText = [
      "Halo *Project SEJ*, saya ingin berkonsultasi mengenai proyek:",
      "",
      `• *Nama:* ${name.trim()}`,
      `• *Nomor WhatsApp:* ${whatsapp.trim()}`,
      `• *Jenis Layanan:* ${service}`,
      `• *Pesan / Kebutuhan:* ${message.trim()}`,
    ].join("\n");

    const waUrl = `https://wa.me/${
      COMPANY_INFO.whatsappNumber
    }?text=${encodeURIComponent(formattedText)}`;

    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto text-center"
        >
          <span className="inline-block px-3.5 py-1.5 rounded-full bg-brand-light border border-slate-200 text-brand-primary text-xs font-bold uppercase tracking-wider">
            Hubungi Kami
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-brand-dark tracking-tight">
            Siap Mewujudkan Bangunan Impian Anda?
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            Diskusikan kebutuhan desain dan pembangunan Anda bersama tim Project
            SEJ.
          </p>
        </motion.div>

        <div className="mt-14 grid lg:grid-cols-12 gap-10 items-start">
          {/* Left Contact Info & Map */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="bg-brand-light rounded-2xl p-7 border border-slate-200/80 space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-brand-primary text-white flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    WhatsApp
                  </p>
                  <a
                    href={buildWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-base font-bold text-brand-dark hover:text-brand-primary transition-colors"
                  >
                    {COMPANY_INFO.whatsappDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-brand-primary text-white flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Email
                  </p>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="text-base font-bold text-brand-dark hover:text-brand-primary transition-colors break-all"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-brand-primary text-white flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Lokasi Layanan
                  </p>
                  <p className="text-base font-bold text-brand-dark">
                    {COMPANY_INFO.serviceArea}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-brand-primary text-white flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Jam Operasional
                  </p>
                  <p className="text-base font-bold text-brand-dark">
                    {COMPANY_INFO.operatingHours}
                  </p>
                </div>
              </div>

              {/* Direct Action Buttons */}
              <div className="pt-3 flex flex-col sm:flex-row gap-3">
                <a
                  href={buildWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-bold bg-brand-accent text-white hover:bg-[#bf2834] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat WhatsApp</span>
                </a>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-bold bg-white text-brand-primary border border-slate-300 hover:border-brand-primary transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>Kirim Email</span>
                </a>
              </div>
            </div>

            {/* Google Maps Embed */}
            <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-soft bg-slate-100">
              <iframe
                title="Lokasi Layanan Project SEJ Makassar"
                src={COMPANY_INFO.mapsEmbedUrl}
                width="100%"
                height="230"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="px-4 py-2.5 bg-brand-light flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-600">
                  Makassar, Sulawesi Selatan
                </span>
                <a
                  href={COMPANY_INFO.mapsDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-bold text-brand-primary hover:underline"
                >
                  <span>Buka Maps</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right WhatsApp Consultation Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 bg-white rounded-2xl p-7 sm:p-10 border border-slate-200/90 shadow-elevated"
          >
            <h3 className="text-2xl font-extrabold text-brand-dark">
              Formulir Konsultasi Cepat
            </h3>
            <p className="mt-1.5 text-sm text-slate-600">
              Isi detail kebutuhan Anda di bawah ini. Pesan akan otomatis
              terhubung ke WhatsApp tim Project SEJ.
            </p>

            <form onSubmit={handleSubmit} className="mt-7 space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="client-name"
                    className="block text-sm font-bold text-brand-dark mb-2"
                  >
                    Nama Lengkap <span className="text-brand-accent">*</span>
                  </label>
                  <input
                    id="client-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Masukkan nama Anda"
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm text-brand-dark placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-brand-primary transition-all"
                  />
                </div>

                <div>
                  <label
                    htmlFor="client-whatsapp"
                    className="block text-sm font-bold text-brand-dark mb-2"
                  >
                    Nomor WhatsApp <span className="text-brand-accent">*</span>
                  </label>
                  <input
                    id="client-whatsapp"
                    type="tel"
                    required
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="Contoh: 081234567890"
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm text-brand-dark placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-brand-primary transition-all"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="service-type"
                  className="block text-sm font-bold text-brand-dark mb-2"
                >
                  Jenis Layanan <span className="text-brand-accent">*</span>
                </label>
                <select
                  id="service-type"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm text-brand-dark bg-white focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-brand-primary transition-all"
                >
                  <option value="Architecture Design">Architecture Design</option>
                  <option value="Interior Design">Interior Design</option>
                  <option value="Construction & Building">
                    Construction & Building
                  </option>
                  <option value="Construction Consultant">
                    Construction Consultant
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="client-message"
                  className="block text-sm font-bold text-brand-dark mb-2"
                >
                  Pesan / Detail Proyek{" "}
                  <span className="text-brand-accent">*</span>
                </label>
                <textarea
                  id="client-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Ceritakan lokasi proyek, perkiraan luas, atau kebutuhan desain/pembangunan Anda..."
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm text-brand-dark placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-brand-primary transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl text-base font-bold bg-brand-primary text-white hover:bg-brand-secondary transition-all duration-200 shadow-md hover:shadow-lg"
              >
                <Send className="w-4 h-4" />
                <span>Kirim Konsultasi ke WhatsApp</span>
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
