import { valueProps } from "@/content/site";
import { Container } from "@/components/layout/container";

export function ValueProps() {
  return (
    <section className="border-y border-neutral-300/80 bg-white/40 py-20 sm:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-neutral-500">
              Kenapa superYZ
            </p>
            <h2 className="mt-4 max-w-sm text-4xl font-semibold leading-[1.05] tracking-[-0.035em] text-balance sm:text-5xl">
              Dibuat untuk dipakai, bukan sekadar dipamerkan.
            </h2>
          </div>

          <div className="grid gap-px overflow-hidden rounded-[24px] border border-neutral-300 bg-neutral-300 sm:grid-cols-2">
            {valueProps.map((item, index) => (
              <div
                key={item.title}
                className="group bg-[#f3f3f3]/90 p-6 transition-colors duration-500 hover:bg-white sm:p-8"
              >
                <span className="text-xs font-medium tracking-[0.18em] text-neutral-400">
                  0{index + 1}
                </span>
                <h3 className="mt-6 text-lg font-medium tracking-tight">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
