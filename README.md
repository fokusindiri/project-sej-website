# Website Company Profile — PROJECT SEJ

Website company profile resmi **Project SEJ** (Architecture, Interior Design & Construction) berbasis di Makassar dan sekitarnya. Dibangun dengan **Next.js App Router**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, dan **Lucide React**.

## Struktur Folder Utama

```text
project-sej-website/
├── public/
│   └── images/                  # Simpan file logo & foto proyek asli Anda di folder ini
├── src/
│   ├── app/
│   │   ├── globals.css          # Konfigurasi Tailwind & style global
│   │   ├── layout.tsx           # Metadata SEO, Open Graph, dan font Plus Jakarta Sans
│   │   └── page.tsx             # Halaman utama (assembly seluruh section)
│   ├── components/              # Komponen modular untuk setiap section
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── Stats.tsx
│   │   ├── About.tsx
│   │   ├── Services.tsx
│   │   ├── Portfolio.tsx
│   │   ├── WhyChooseUs.tsx
│   │   ├── WorkProcess.tsx
│   │   ├── Contact.tsx
│   │   ├── Footer.tsx
│   │   └── FloatingWhatsApp.tsx
│   └── config/
│       └── siteAssets.ts        # PUSAT KONFIGURASI: Ganti logo, foto, & data portofolio di sini
├── next.config.mjs
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

## Cara Menjalankan di VS Code

1. Ekstrak file ZIP ini dan buka foldernya di **VS Code**.
2. Buka terminal di VS Code (`Ctrl + ~`), lalu jalankan perintah:
   ```bash
   npm install
   ```
3. Jalankan server development lokal:
   ```bash
   npm run dev
   ```
4. Buka browser dan akses `http://localhost:3000`.

## Cara Mengganti Logo & Foto Proyek

Semua aset gambar dipusatkan di **satu file** agar mudah dikelola tanpa perlu mengedit banyak komponen:

1. Masukkan file logo dan foto proyek Anda ke dalam folder `public/images/` (misalnya: `logo-project-sej.png`, `hero-banner.jpg`, `about-office.jpg`, `proyek-1.jpg`, dst.).
2. Buka file **`src/config/siteAssets.ts`**.
3. Ubah URL placeholder menjadi path lokal Anda, contoh:
   - `logoUrl: "/images/logo-project-sej.png"`
   - `heroImage: "/images/hero-banner.jpg"`
   - `aboutImage: "/images/about-office.jpg"`
   - Dan pada array `portfolioProjects`, ubah properti `image` menjadi `"/images/proyek-1.jpg"`, dst.

## Deploy ke Vercel

1. Push repository project ini ke **GitHub**.
2. Login ke [Vercel](https://vercel.com), klik **Add New Project**, dan import repository GitHub Anda.
3. Klik **Deploy** — Vercel akan otomatis mendeteksi Next.js dan mem-build project Anda hingga siap online.
