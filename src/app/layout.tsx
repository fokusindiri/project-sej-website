import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Project SEJ | Kontraktor Bangunan, Arsitektur & Interior Makassar",
  description:
    "Solusi profesional untuk desain arsitektur, interior, konstruksi bangunan, dan konsultasi pembangunan di Makassar dan sekitarnya sejak 1997. Design dari Hati, Bangun Sepenuh Jiwa.",
  keywords: [
    "Kontraktor Makassar",
    "Jasa Arsitek Makassar",
    "Desain Interior Makassar",
    "Konstruksi Bangunan Makassar",
    "Project SEJ",
    "PT Surya Endar Jaya",
    "Konsultan Pembangunan Makassar",
  ],
  authors: [{ name: "Project SEJ - Suhendarsono" }],
  openGraph: {
    title: "Project SEJ | Design dari Hati, Bangun Sepenuh Jiwa",
    description:
      "Mitra profesional desain arsitektur, interior, dan konstruksi bangunan di Makassar sejak 1997 dengan pengalaman lebih dari 250 bangunan.",
    type: "website",
    locale: "id_ID",
    siteName: "Project SEJ",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={plusJakarta.variable}>
      <body className="font-sans antialiased bg-white text-brand-dark">
        {children}
      </body>
    </html>
  );
}
