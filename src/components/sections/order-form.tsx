"use client";

import { useState, type FormEvent } from "react";
import { packages } from "@/content/services";
import { site } from "@/content/site";
import { hasWhatsApp, whatsappLink } from "@/lib/whatsapp";
import { Button } from "@/components/ui/button";

const inputClass =
  "mt-2 w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-[var(--accent)] focus:outline-none";

export function OrderForm() {
  const [status, setStatus] = useState("");
  const [form, setForm] = useState({
    name: "",
    business: "",
    package: "bisnis",
    message: "",
  });

  function update(field: keyof typeof form, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!hasWhatsApp) {
      setStatus("Form belum bisa dikirim saat ini. Silakan coba lagi nanti.");
      return;
    }

    const chosen = packages.find((pkg) => pkg.id === form.package);
    const text = [
      `Halo ${site.name}, saya ${form.name}.`,
      form.business ? `Bisnis: ${form.business}.` : "",
      `Paket yang diminati: ${chosen?.name ?? form.package}.`,
      form.message ? `Kebutuhan: ${form.message}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    window.open(whatsappLink(text), "_blank", "noopener,noreferrer");
    setStatus("WhatsApp dibuka di tab baru. Lanjutkan percakapan di sana.");
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-xs font-medium text-white/60">
            Nama
          </label>
          <input
            id="name"
            required
            maxLength={80}
            autoComplete="name"
            value={form.name}
            onChange={(event) => update("name", event.target.value)}
            placeholder="Nama kamu"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="business" className="text-xs font-medium text-white/60">
            Nama bisnis
          </label>
          <input
            id="business"
            maxLength={80}
            autoComplete="organization"
            value={form.business}
            onChange={(event) => update("business", event.target.value)}
            placeholder="Opsional"
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="package" className="text-xs font-medium text-white/60">
          Paket
        </label>
        <select
          id="package"
          value={form.package}
          onChange={(event) => update("package", event.target.value)}
          className={`${inputClass} appearance-none`}
        >
          {packages.map((pkg) => (
            <option key={pkg.id} value={pkg.id} className="bg-neutral-900">
              {pkg.name} — {pkg.priceLabel}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className="text-xs font-medium text-white/60">
          Ceritakan kebutuhanmu
        </label>
        <textarea
          id="message"
          rows={4}
          maxLength={1000}
          value={form.message}
          onChange={(event) => update("message", event.target.value)}
          placeholder="Contoh: butuh website profil untuk klinik, sudah punya logo."
          className={`${inputClass} resize-none`}
        />
      </div>

      <Button type="submit" size="lg" className="w-full">
        {hasWhatsApp ? "Kirim lewat WhatsApp" : "Kirim permintaan"}
        <span aria-hidden>→</span>
      </Button>

      {status ? (
        <p role="status" className="text-xs leading-relaxed text-white/50">
          {status}
        </p>
      ) : (
        <p className="text-xs leading-relaxed text-white/35">
          {hasWhatsApp
            ? "Dengan mengirim, kamu akan diarahkan ke WhatsApp dengan pesan yang sudah terisi."
            : "Isi data di atas untuk memulai konsultasi."}
        </p>
      )}
    </form>
  );
}
