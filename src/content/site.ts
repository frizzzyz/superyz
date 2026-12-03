export const site = {
  name: "superYZ",
  tagline: "Web profile yang bikin bisnis kamu dipercaya.",
  description:
    "superYZ membuat website profil untuk personal, UMKM, dan bisnis lokal. Desain rapi, cepat, dan siap dipakai untuk meningkatkan kepercayaan calon klien.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://superyz.com",
  email: process.env.NEXT_PUBLIC_EMAIL ?? "",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "",
  instagram: "",
  city: "Indonesia",
  operatingHours: "Senin–Sabtu, 09.00–18.00",
};

export const nav = [
  { label: "Layanan", href: "#layanan" },
  { label: "Contoh", href: "#contoh" },
  { label: "Proses", href: "#proses" },
  { label: "Harga", href: "#harga" },
  { label: "FAQ", href: "#faq" },
  { label: "Kontak", href: "#kontak" },
];

export const trustPoints = [
  "Personal branding",
  "UMKM",
  "Klinik",
  "Kafe",
  "Studio",
  "Properti",
  "Pendidikan",
  "Jasa profesional",
];

export const valueProps = [
  {
    title: "Desain yang tidak generik",
    description:
      "Setiap website disusun mengikuti karakter bisnis kamu, bukan template yang sama untuk semua orang.",
  },
  {
    title: "Fokus pada kepercayaan",
    description:
      "Struktur halaman, copywriting, dan bukti sosial diarahkan supaya calon klien yakin sebelum menghubungi.",
  },
  {
    title: "Cepat dan ringan",
    description:
      "Website dibangun dengan teknologi modern, ringan di HP, dan mudah dibuka dari mana saja.",
  },
  {
    title: "Mudah dihubungi",
    description:
      "Tombol WhatsApp dan form kontak ditempatkan di titik yang paling mungkin mendatangkan pesan.",
  },
];
