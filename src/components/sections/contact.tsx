import { site } from "@/content/site";
import { Container } from "@/components/layout/container";
import { Badge } from "@/components/ui/badge";
import { OrderForm } from "@/components/sections/order-form";

export function Contact() {
  return (
    <section
      id="kontak"
      className="relative scroll-mt-24 overflow-hidden py-20 sm:py-28"
    >
      <div
        aria-hidden
        className="glow glow-amber-soft left-1/2 top-10 size-[620px] -translate-x-1/2"
      />
      <Container className="relative">
        <div className="relative overflow-hidden rounded-[32px] bg-neutral-950 text-white">
          <div
            aria-hidden
            className="glow glow-amber-dim -left-24 top-0 size-80"
          />
          <div
            aria-hidden
            className="glow glow-sky-dim -right-24 bottom-0 size-72"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
          />
          <div className="relative grid gap-10 p-7 sm:p-10 lg:grid-cols-2 lg:gap-16 lg:p-14">
            <div className="flex flex-col justify-between">
              <div>
                <Badge className="border-white/15 bg-white/5 text-white/70">
                  <span className="size-1.5 rounded-full bg-[var(--accent)]" />
                  Mulai proyek
                </Badge>
                <h2 className="mt-7 max-w-md text-4xl font-semibold leading-[1.02] tracking-[-0.04em] text-balance sm:text-5xl">
                  Siap punya website yang lebih meyakinkan?
                </h2>
                <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/55">
                  Ceritakan bisnis kamu. Saya bantu pilih paket dan susun struktur
                  yang paling masuk akal, tanpa memaksakan fitur yang tidak perlu.
                </p>
              </div>

              <dl className="mt-10 grid gap-5 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-white/35">Jam kerja</dt>
                  <dd className="mt-1 text-white/80">{site.operatingHours}</dd>
                </div>
                <div>
                  <dt className="text-white/35">Lokasi</dt>
                  <dd className="mt-1 text-white/80">{site.city}</dd>
                </div>
              </dl>
            </div>

            <div className="rounded-[24px] border border-white/10 bg-white/[0.03] p-5 sm:p-7">
              <OrderForm />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
