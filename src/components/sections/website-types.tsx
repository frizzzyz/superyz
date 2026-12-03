import { websiteTypes } from "@/content/portfolio";
import { Container } from "@/components/layout/container";
import { BrowserMockup } from "@/components/shared/browser-mockup";

export function WebsiteTypes() {
  return (
    <section
      id="contoh"
      className="relative scroll-mt-24 overflow-hidden py-20 sm:py-28"
    >
      <div
        aria-hidden
        className="glow glow-amber-soft -right-44 top-1/4 size-[540px]"
      />
      <div
        aria-hidden
        className="glow glow-emerald -left-32 bottom-0 size-[420px]"
      />
      <Container className="relative">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-neutral-500">
              Contoh arah desain
            </p>
            <h2 className="mt-4 text-4xl font-semibold leading-[1.02] tracking-[-0.035em] text-balance sm:text-5xl">
              Bentuk website yang bisa kamu pesan.
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-neutral-600">
            Ini mockup arah desain, bukan hasil kerja klien. Portofolio asli akan
            ditambahkan setelah proyek pertama selesai.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {websiteTypes.map((item, index) => (
            <article
              key={item.id}
              className={`lift group overflow-hidden rounded-[28px] border border-neutral-300 p-5 sm:p-7 ${
                index === 0 ? "bg-white" : "bg-[#f7f7f7]"
              }`}
            >
              <BrowserMockup
                accent={item.accent}
                dark={index === 1}
                label={`${item.id}.superyz.com`}
                className="border-neutral-200/10"
              />

              <div className="mt-6 flex items-start justify-between gap-6">
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.18em] text-neutral-400">
                    {item.category}
                  </p>
                  <h3 className="mt-2 text-xl font-medium tracking-tight">
                    {item.title}
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-neutral-600">
                    {item.description}
                  </p>
                </div>
                <span className="mt-1 text-neutral-300 transition-transform group-hover:translate-x-0.5 group-hover:text-neutral-900">
                  →
                </span>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
