import { included, packages } from "@/content/services";
import { cn } from "@/lib/utils";
import { Container } from "@/components/layout/container";
import { ButtonLink } from "@/components/ui/button";

function CheckIcon() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 20 20"
      fill="none"
      className="mt-0.5 size-4 shrink-0"
    >
      <path
        d="m4.5 10.5 3.2 3.2 7.8-7.8"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Pricing() {
  return (
    <section
      id="harga"
      className="relative scroll-mt-24 overflow-hidden py-20 sm:py-28"
    >
      <div
        aria-hidden
        className="glow glow-amber-soft -left-40 top-1/3 size-[520px]"
      />
      <div
        aria-hidden
        className="glow glow-sky -right-32 top-10 size-[440px]"
      />
      <Container className="relative">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-neutral-500">
              Harga
            </p>
            <h2 className="mt-4 text-4xl font-semibold leading-[1.02] tracking-[-0.035em] text-balance sm:text-5xl">
              Paket jelas. Tanpa kejutan di akhir.
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-neutral-600">
            Semua paket sudah termasuk hosting dan penamaan domain. Pilih sesuai
            kebutuhan, bukan sesuai bujet semata.
          </p>
        </div>

        <div className="mt-12 grid items-start gap-4 lg:grid-cols-3">
          {packages.map((pkg) => (
            <article
              key={pkg.id}
              className={cn(
                "lift relative flex h-full flex-col overflow-hidden rounded-[28px] border p-7 sm:p-8",
                pkg.highlighted
                  ? "border-neutral-950 bg-neutral-950 text-white"
                  : "border-neutral-300 bg-white text-neutral-950",
              )}
            >
              {pkg.highlighted ? (
                <>
                  <span
                    aria-hidden
                    className="glow glow-amber -right-16 -top-24 size-64"
                  />
                  <span className="absolute right-6 top-6 rounded-full bg-[var(--accent)] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-neutral-950">
                    Paling dipilih
                  </span>
                </>
              ) : null}

              <p
                className={cn(
                  "text-sm font-medium",
                  pkg.highlighted ? "text-white/60" : "text-neutral-500",
                )}
              >
                {pkg.name}
              </p>

              <div className="mt-6 flex items-end gap-2">
                <span className="text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
                  {pkg.priceLabel}
                </span>
                <span
                  className={cn(
                    "pb-1 text-sm",
                    pkg.highlighted ? "text-white/45" : "text-neutral-500",
                  )}
                >
                  /proyek
                </span>
              </div>

              <p
                className={cn(
                  "mt-5 text-sm leading-relaxed",
                  pkg.highlighted ? "text-white/60" : "text-neutral-600",
                )}
              >
                {pkg.description}
              </p>

              <div
                className={cn(
                  "my-7 h-px w-full",
                  pkg.highlighted ? "bg-white/10" : "bg-neutral-200",
                )}
              />

              <p
                className={cn(
                  "text-sm font-medium",
                  pkg.highlighted ? "text-[var(--accent)]" : "text-neutral-950",
                )}
              >
                {pkg.hosting}
              </p>

              <ul className="mt-5 space-y-3 text-sm">
                {pkg.features.map((feature) => (
                  <li
                    key={feature}
                    className={cn(
                      "flex gap-3",
                      pkg.highlighted ? "text-white/65" : "text-neutral-600",
                    )}
                  >
                    <CheckIcon />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-8">
                <ButtonLink
                  href="#kontak"
                  variant={pkg.highlighted ? "primary" : "dark"}
                  className="w-full"
                >
                  Pilih {pkg.name}
                </ButtonLink>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-6 grid gap-6 rounded-[24px] border border-neutral-300 bg-white p-6 sm:p-8 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <p className="text-sm font-medium">Semua paket termasuk</p>
            <ul className="mt-3 grid gap-2 text-sm text-neutral-600 sm:grid-cols-2">
              {included.map((item) => (
                <li key={item} className="flex gap-2">
                  <CheckIcon />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <p className="text-xs leading-relaxed text-neutral-500 lg:text-right">
            Harga belum termasuk perpanjangan domain dan hosting setelah masa gratis
            berakhir. Biaya perpanjangan akan diinformasikan sebelum jatuh tempo.
          </p>
        </div>
      </Container>
    </section>
  );
}
