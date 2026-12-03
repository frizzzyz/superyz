import { Container } from "@/components/layout/container";
import { BrowserMockup } from "@/components/shared/browser-mockup";

const services = [
  {
    number: "01",
    title: "Landing page",
    description:
      "Satu halaman fokus untuk memperkenalkan jasa dan mengarahkan pengunjung ke WhatsApp.",
  },
  {
    number: "02",
    title: "Company profile",
    description:
      "Profil bisnis lengkap: tentang, layanan, portofolio, dan kontak yang mudah dipercaya.",
  },
  {
    number: "03",
    title: "Portfolio & katalog",
    description:
      "Tampilkan karya atau produk dalam susunan rapi, lengkap dengan tombol pemesanan.",
  },
];

export function Services() {
  return (
    <section
      id="layanan"
      className="relative scroll-mt-24 overflow-hidden py-20 sm:py-28"
    >
      <div
        aria-hidden
        className="glow glow-amber-soft -left-44 top-24 size-[560px]"
      />
      <div
        aria-hidden
        className="glow glow-sky -right-40 bottom-10 size-[480px]"
      />
      <Container className="relative">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-neutral-500">
              Layanan
            </p>
            <h2 className="mt-4 text-4xl font-semibold leading-[1.02] tracking-[-0.035em] text-balance sm:text-5xl">
              Bukan sekadar tampilan. Ini alat untuk dipercaya.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-neutral-600">
            Website yang menyusun informasi penting bisnis kamu dengan jelas, supaya
            calon klien tidak perlu menebak-nebak.
          </p>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-12">
          <div className="relative overflow-hidden rounded-[28px] bg-neutral-950 p-7 text-white sm:p-10 lg:col-span-7">
            <div
              aria-hidden
              className="glow glow-amber -right-24 -top-24 size-72"
            />
            <div
              aria-hidden
              className="glow glow-sky-dim -bottom-28 left-10 size-56"
            />
            <div className="relative">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/40">
                Fokus utama
              </p>
              <h3 className="mt-4 max-w-md text-2xl font-medium leading-snug tracking-tight sm:text-3xl">
                Website yang menjelaskan bisnis kamu sebelum kamu bicara.
              </h3>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-white/55">
                Struktur halaman, teks, dan tombol diarahkan untuk satu hal: membuat
                pengunjung yakin dan menghubungi kamu.
              </p>

              <BrowserMockup
                className="mt-8 max-w-lg"
                accent="from-amber-200 to-amber-400"
                dark
                label="superyz.com"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {services.map((service) => (
              <div
                key={service.number}
                className="lift group flex flex-col justify-between rounded-[24px] border border-neutral-300 bg-white p-6 hover:border-neutral-400 sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium tracking-[0.18em] text-neutral-400">
                      {service.number}
                    </span>
                    <span className="text-neutral-300 transition-transform group-hover:translate-x-0.5 group-hover:text-neutral-900">
                      →
                    </span>
                  </div>
                  <h3 className="mt-8 text-xl font-medium tracking-tight">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-4 rounded-[24px] border border-neutral-300 bg-[var(--accent)] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
          <p className="max-w-2xl text-lg font-medium leading-snug tracking-tight text-neutral-950">
            Semua paket sudah termasuk hosting, penamaan domain, dan tampilan yang
            responsif di HP maupun desktop.
          </p>
          <a
            href="#harga"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-neutral-950 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
          >
            Lihat paket
            <span aria-hidden>→</span>
          </a>
        </div>
      </Container>
    </section>
  );
}
