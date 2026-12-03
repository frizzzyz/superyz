import { ButtonLink } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/layout/container";
import { Navbar } from "@/components/layout/navbar";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#080808] text-white">
      <Navbar />

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.14] [background-image:linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)]"
      />
      <div
        aria-hidden
        className="glow glow-amber -bottom-56 left-1/2 h-[620px] w-[1040px] -translate-x-1/2"
      />
      <div
        aria-hidden
        className="glow glow-sky -right-40 top-10 size-[520px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-300/60 to-transparent"
      />

      <Container className="relative flex min-h-[92vh] flex-col justify-center pb-16 pt-36">
        <div className="max-w-5xl">
          <Badge className="animate-rise border-white/15 bg-white/5 text-white/70">
            <span className="size-1.5 rounded-full bg-[var(--accent)]" />
            Web profile untuk bisnis yang serius
          </Badge>

          <h1 className="animate-rise mt-7 text-5xl font-semibold leading-[0.95] tracking-[-0.045em] text-balance [animation-delay:120ms] sm:text-6xl lg:text-[84px]">
            Website profil yang bikin bisnis kamu{" "}
            <span className="text-[var(--accent)]">dipercaya.</span>
          </h1>
        </div>

        <div className="animate-rise mt-10 grid gap-8 [animation-delay:260ms] lg:mt-14 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div className="flex flex-wrap items-center gap-3">
            <ButtonLink href="#kontak" size="lg" className="group">
              Mulai proyek
              <span
                aria-hidden
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </ButtonLink>
            <ButtonLink
              href="#harga"
              size="lg"
              variant="outline"
              className="border-white/20 text-white hover:bg-white/10"
            >
              Lihat paket
            </ButtonLink>
          </div>

          <div className="max-w-md lg:justify-self-end">
            <p className="text-base leading-relaxed text-white/60">
              superYZ membuat website profil untuk personal, UMKM, dan bisnis lokal.
              Rapi, cepat, dan dirancang untuk membuat calon klien lebih percaya
              sebelum menghubungi kamu.
            </p>
          </div>
        </div>

        <div className="animate-rise mt-16 grid gap-6 border-t border-white/10 pt-6 text-sm [animation-delay:400ms] sm:grid-cols-3">
          {[
            ["3–7 hari", "Rata-rata pengerjaan"],
            ["Hosting + domain", "Sudah termasuk di paket"],
            ["Mulai Rp200rb", "Tanpa biaya tersembunyi"],
          ].map(([title, description]) => (
            <div key={title}>
              <p className="font-medium text-white">{title}</p>
              <p className="mt-1 text-white/45">{description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
