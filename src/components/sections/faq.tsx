import { faqs } from "@/content/faq";
import { Container } from "@/components/layout/container";

export function Faq() {
  return (
    <section
      id="faq"
      className="scroll-mt-24 border-y border-neutral-300/80 bg-white/40 py-20 sm:py-24"
    >
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-neutral-500">
              FAQ
            </p>
            <h2 className="mt-4 max-w-sm text-4xl font-semibold leading-[1.05] tracking-[-0.035em] text-balance sm:text-5xl">
              Hal yang biasanya ditanyakan.
            </h2>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-neutral-600">
              Masih ada yang belum terjawab? Langsung tanya lewat form di bawah.
            </p>
          </div>

          <div className="divide-y divide-neutral-300 border-t border-neutral-300">
            {faqs.map((faq) => (
              <details key={faq.question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-left text-base font-medium tracking-tight">
                  {faq.question}
                  <span
                    aria-hidden
                    className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full border border-neutral-300 text-neutral-500 transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 max-w-xl pr-10 text-sm leading-relaxed text-neutral-600">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
