import { processSteps } from "@/content/process";
import { Container } from "@/components/layout/container";

export function Process() {
  return (
    <section
      id="proses"
      className="relative scroll-mt-24 overflow-hidden bg-neutral-950 py-20 text-white sm:py-28"
    >
      <div
        aria-hidden
        className="glow glow-amber-dim -left-32 top-0 size-[520px]"
      />
      <div
        aria-hidden
        className="glow glow-sky-dim -right-32 bottom-0 size-[460px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
      />
      <Container className="relative">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-white/40">
              Proses
            </p>
            <h2 className="mt-4 text-4xl font-semibold leading-[1.02] tracking-[-0.035em] text-balance sm:text-5xl">
              Dari obrolan singkat sampai online.
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-white/50">
            Tidak perlu paham teknis. Kamu cukup cerita soal bisnis dan target
            kliennya.
          </p>
        </div>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step) => (
            <div key={step.number} className="border-t border-white/15 pt-6">
              <span className="text-sm font-medium tracking-[0.18em] text-[var(--accent)]">
                {step.number}
              </span>
              <h3 className="mt-5 text-xl font-medium tracking-tight">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/50">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
