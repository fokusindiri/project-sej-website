
export type PortfolioCategory =
  | "All"
  | "Architecture"
  | "Interior"
  | "Residential"
  | "Construction";

export interface PortfolioItem {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, "All">;
  location: string;
  year: string;
  image: string;
  images: string[];
  description: string;
}

/**
 * KONFIGURASI TERPUSAT ASET & INFORMASI PERUSAHAAN
 * Simpan gambar lokal di folder public/images/.
 */
export const SITE_ASSETS = {
  logoUrl: "/images/logo-sej.png",
  logoAlt: "Logo Project SEJ",

  heroImage:
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80",
  heroImageAlt: "Arsitektur Bangunan Modern Project SEJ",

  aboutImage:
    "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80",
  aboutImageAlt: "Perencanaan Arsitektur dan Konstruksi Project SEJ",

  whyChooseUsImage:
    "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=80",
  whyChooseUsImageAlt: "Tim Konstruksi Profesional Project SEJ",
};

export const COMPANY_INFO = {
  brandName: "Project SEJ",
  formerCompany: "PT. Surya Endar Jaya (SEJ)",
  founder: "Suhendarsono",
  establishedYear: 1997,
  transformationYear: 2024,
  buildingsCompleted: 250,
  serviceArea: "Makassar dan sekitarnya",
  tagline: "Design dari Hati, Bangun Sepenuh Jiwa",
  whatsappNumber: "62882021654101",
  whatsappDisplay: "0882 0216 54101",
  email: "sejproject97@gmail.com",
  operatingHours: "08.00–20.00 WITA",
  mapsEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d127160.27364264666!2d119.34968974999999!3d-5.1476651!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dbee329d96c4671%3A0x3030bfbcaf770b0!2sMakassar%2C%20Kota%20Makassar%2C%20Sulawesi%20Selatan!5e0!3m2!1sid!2sid!4v1710000000000!5m2!1sid!2sid",
  mapsDirectUrl: "https://maps.google.com/?q=Makassar,+Sulawesi+Selatan",
  socials: {
    instagram: "https://www.instagram.com/project.sej",
    facebook: "https://www.facebook.com/share/19DTmUZ4yp/",
    tiktok: "https://www.tiktok.com/@project.sej",
  },
};

export function buildWhatsAppLink(customMessage?: string): string {
  const defaultMsg =
    "Halo Project SEJ, saya ingin berkonsultasi mengenai kebutuhan desain/pembangunan proyek saya.";
  const text = encodeURIComponent(customMessage || defaultMsg);
  return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${text}`;
}

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  "All",
  "Architecture",
  "Interior",
  "Construction",
];

/**
 * DATA PORTOFOLIO PROYEK
 *
 * image  = foto utama/default
 * images = kumpulan foto galeri untuk setiap proyek
 *
 * Foto di bawah masih menggunakan foto referensi Unsplash.
 * Ganti dengan foto proyek asli Project SEJ jika sudah tersedia.
 */
export const PORTFOLIO_PROJECTS: PortfolioItem[] = [
  {
    id: "proj-01",
    title: "Modern Tropical Residence",
    category: "Residential",
    location: "Makassar",
    year: "2024",
    image:
      "/images/project-01.jpg",
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=80",
    ],
    description:
      "Hunian modern dua lantai dengan pencahayaan alami maksimal, sirkulasi udara tropis, dan tata ruang fungsional untuk keluarga.",
  },
  {
    id: "proj-02",
    title: "Contemporary Commercial Facade",
    category: "Architecture",
    location: "Makassar",
    year: "2024",
    image:
      "/images/project-01.jpg",
    images: [
      "/images/project-01.01.jpg",
      "/images/project-01.02.jpg",
      "/images/project-01.03.jpg",
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=80",
    ],
    description:
      "Perancangan arsitektur bangunan komersial modern yang mengedepankan efisiensi ruang, karakter visual tegas, dan ketahanan struktur.",
  },
  {
    id: "proj-03",
    title: "Warm Minimalist Living & Dining",
    category: "Interior",
    location: "Makassar",
    year: "2024",
    image:
      "/images/project-02.jpg",
    images: [
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80",
    ],
    description:
      "Penataan interior ruang keluarga dan ruang makan berkonsep hangat dengan material kayu natural dan pencahayaan ambient.",
  },
  {
    id: "proj-04",
    title: "Multi-Story Structural Development",
    category: "Construction",
    location: "Makassar & Sekitarnya",
    year: "2023",
    image:
      "/images/project-03.jpg",
    images: [
      "/images/project-03.01.jpg",
      "/images/project-03.02.jpg",
      "/images/project-03.03.jpg",
      "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=80",
    ],
    description:
      "Pelaksanaan konstruksi struktur bertingkat dengan pengawasan mutu ketat dan standar keselamatan kerja profesional.",
  },
  {
    id: "proj-05",
    title: "Executive Office Interior Suite",
    category: "Interior",
    location: "Makassar",
    year: "2024",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1497366858526-0766cadbe8fa?auto=format&fit=crop&w=1200&q=80",
    ],
    description:
      "Desain interior ruang kerja profesional yang mendukung produktivitas tim serta menghadirkan kesan elegan bagi klien.",
  },
  {
    id: "proj-06",
    title: "Private Villa & Courtyard Design",
    category: "Architecture",
    location: "Gowa - Makassar",
    year: "2023",
    image:
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=80",
    ],
    description:
      "Konsep arsitektur hunian privat yang menyatukan area indoor dan taman dalam untuk kenyamanan jangka panjang.",
  },
];
