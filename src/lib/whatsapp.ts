import { site } from "@/content/site";

export function normalizeWhatsApp(value: string) {
  const digits = value.replace(/\D/g, "");

  if (!digits) return "";

  // Nomor lokal 08xx → 628xx
  if (digits.startsWith("0")) {
    return `62${digits.slice(1)}`;
  }

  return digits;
}

export const whatsappNumber = normalizeWhatsApp(site.whatsapp);

export const hasWhatsApp = whatsappNumber.length > 0;

export function whatsappLink(message: string) {
  if (!hasWhatsApp) {
    return "#kontak";
  }

  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}
