import { trustPoints } from "@/content/site";
import { Container } from "@/components/layout/container";
import { Marquee } from "@/components/shared/marquee";

export function TrustedBy() {
  return (
    <section className="border-b border-neutral-300/80 py-10">
      <Container>
        <p className="text-center text-xs font-medium uppercase tracking-[0.22em] text-neutral-500">
          Cocok untuk
        </p>

        <div className="relative mt-6 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <Marquee className="animate-marquee flex w-max items-center gap-10 pr-10 hover:[animation-play-state:paused] sm:gap-14">
            {trustPoints.map((point) => (
              <span
                key={point}
                className="text-sm font-semibold uppercase tracking-[0.12em] text-neutral-400 transition-colors hover:text-neutral-700 sm:text-base"
              >
                {point}
              </span>
            ))}
            {trustPoints.map((point) => (
              <span
                key={`${point}-duplicate`}
                aria-hidden
                className="text-sm font-semibold uppercase tracking-[0.12em] text-neutral-400 sm:text-base"
              >
                {point}
              </span>
            ))}
          </Marquee>
        </div>
      </Container>
    </section>
  );
}
