import { LandingReveal } from "@/components/landing/landing-reveal";

export function LandingStatement() {
  return (
    <section className="border-y border-black/10 bg-white">
      <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32 lg:px-8">
        <LandingReveal className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-ink sm:text-5xl">
            <span className="block">You don&apos;t need</span>
            <span className="block">another complicated</span>
            <span className="block">project manager.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-md text-base leading-relaxed text-muted sm:text-lg">
            You need a clear place for the work, the next step, and the
            decisions that got you there.
          </p>
        </LandingReveal>
      </div>
    </section>
  );
}
