import type { WebsiteType } from "@/types";

export const websiteTypes: WebsiteType[] = [
  {
    id: "landing",
    title: "Landing Page",
    category: "1 halaman",
    description:
      "Satu halaman fokus untuk memperkenalkan produk atau jasa dan mengarahkan pengunjung ke WhatsApp.",
    accent: "from-amber-200 to-amber-400",
  },
  {
    id: "company",
    title: "Company Profile",
    category: "3–5 halaman",
    description:
      "Profil bisnis lengkap: tentang, layanan, portofolio, dan kontak. Cocok untuk UMKM dan jasa profesional.",
    accent: "from-neutral-700 to-neutral-900",
  },
  {
    id: "personal",
    title: "Portfolio Personal",
    category: "Personal branding",
    description:
      "Menampilkan karya, pengalaman, dan keahlian kamu dalam satu website yang rapi dan mudah dibagikan.",
    accent: "from-emerald-200 to-emerald-400",
  },
  {
    id: "catalog",
    title: "Katalog Usaha",
    category: "Produk & layanan",
    description:
      "Daftar produk atau layanan dengan foto, deskripsi, dan tombol pemesanan langsung ke WhatsApp.",
    accent: "from-sky-200 to-sky-400",
  },
];
