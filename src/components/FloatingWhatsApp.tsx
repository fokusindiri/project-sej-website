"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppLink } from "@/config/siteAssets";

export default function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppLink(
        "Halo Project SEJ, saya ingin berkonsultasi mengenai kebutuhan proyek saya."
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Konsultasi via WhatsApp Project SEJ"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 px-4 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-elevated transition-all duration-200 hover:-translate-y-0.5"
    >
      <MessageCircle className="w-5 h-5" />
      <span className="hidden sm:inline">WhatsApp Kami</span>
    </a>
  );
}
