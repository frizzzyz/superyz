import type { Package } from "@/types";

export const packages: Package[] = [
  {
    id: "starter",
    name: "Starter",
    price: 200000,
    priceLabel: "Rp200rb",
    description: "Untuk personal atau usaha yang baru mulai dan butuh kehadiran online.",
    hosting: "Hosting gratis 3 bulan",
    features: [
      "1 halaman landing page",
      "Desain responsif",
      "Penamaan domain",
      "Tombol WhatsApp",
      "Revisi 1 kali",
    ],
  },
  {
    id: "bisnis",
    name: "Bisnis",
    price: 249000,
    priceLabel: "Rp249rb",
    description: "Pilihan paling seimbang untuk UMKM dan jasa profesional.",
    hosting: "Hosting gratis 5 bulan",
    highlighted: true,
    features: [
      "Hingga 3 halaman",
      "Desain responsif",
      "Penamaan domain",
      "Form kontak + WhatsApp",
      "SEO dasar",
      "Revisi 2 kali",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    price: 329000,
    priceLabel: "Rp329rb",
    description: "Untuk bisnis yang ingin tampil lebih lengkap dan siap tumbuh.",
    hosting: "Hosting gratis 1 tahun",
    features: [
      "Hingga 5 halaman",
      "Desain responsif",
      "Penamaan domain",
      "Form kontak + WhatsApp",
      "SEO dasar + Google Analytics",
      "Revisi 3 kali",
    ],
  },
];

export const included = [
  "Desain custom mengikuti brand",
  "Tampilan rapi di HP dan desktop",
  "Struktur halaman yang mudah dipahami",
  "Panduan singkat setelah website jadi",
];
