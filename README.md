# Café Enpos – Company Profile Website

Website company profile modern untuk **Café Energi Positif (ENPOS)**, Bandar Lampung.

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS** (custom design tokens)
- **Framer Motion** (animasi & scroll effects)
- **Lucide React** (icons)
- **Google Fonts** – Playfair Display, Lato, Dancing Script

## Struktur Halaman

| Section | Deskripsi |
|---|---|
| **Navbar** | Fixed nav dengan scroll effect, mobile drawer |
| **Hero** | Full-screen hero dengan animasi floating botanical |
| **About** | Profil, Visi & Misi, konsep garden-to-table |
| **Services** | 3 layanan: Café, Konsultasi Psikolog, Working Space |
| **Keunggulan** | 4 keunggulan utama dengan marquee strip |
| **Gallery** | Grid galeri masonry dengan hover overlay |
| **Contact** | Info kontak lengkap + peta + CTA BTI |
| **Footer** | Navigasi + kontak + copyright |

## Cara Menjalankan

```bash
# 1. Install dependencies
npm install

# 2. Jalankan development server
npm run dev

# 3. Buka browser
open http://localhost:3000
```

## Build untuk Production

```bash
npm run build
npm start
```

## Kustomisasi

### Warna (tailwind.config.ts)
```ts
colors: {
  enpos: {
    green: "#2D6A4F",       // Hijau utama
    "green-light": "#40916C",
    "green-pale": "#74C69D",
    "green-mist": "#D8F3DC",
    cream: "#F8F4EE",
    earth: "#6B4F3A",
    charcoal: "#1A1A1A",
  }
}
```

### Gambar Galeri
Ganti URL di `src/components/Gallery.tsx` dengan foto asli dari Instagram @enpos_energipositif.

### Peta
Perbarui koordinat iframe di `src/components/Contact.tsx` dengan koordinat GPS yang akurat.

## Data Café Enpos

- **Berdiri:** 1 Oktober 2021
- **Lokasi:** Palmsville Residence, Jagabaya III, Bandar Lampung 35122
- **Telepon:** 089505329032
- **Email:** café.enpos@btiofficial.co.id
- **Instagram:** @enpos_energipositif
- **Parent Company:** PT. Bhakti Terang Indonesia
