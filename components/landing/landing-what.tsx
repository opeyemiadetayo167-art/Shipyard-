import { LandingEyebrow } from "@/components/landing/landing-eyebrow";
import { LandingReveal } from "@/components/landing/landing-reveal";

const concepts = [
  {
    title: "Plan",
    copy: "Give the project a place to live.",
  },
  {
    title: "Focus",
    copy: "Know what matters next.",
  },
  {
    title: "Remember",
    copy: "Keep the decisions and progress behind the work.",
  },
];

export function LandingWhat() {
  return (
    <section
      id="why-shipyard"
      className="scroll-mt-24 border-t border-black/10 bg-paper"
    >
      <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32 lg:px-8">
        <LandingReveal className="max-w-2xl">
          <LandingEyebrow>What is Shipyard?</LandingEyebrow>
          <h2 className="mt-6 text-3xl font-bold leading-[1.1] tracking-[-0.025em] text-ink sm:text-5xl">
            Everything your project needs to keep moving.
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            Shipyard is one workspace for each thing you&apos;re building — the
            plan, the next step, and the record of how it came together.
          </p>
        </LandingReveal>

        <div className="mt-16 grid gap-y-12 border-t border-black/10 pt-12 sm:mt-20 md:grid-cols-3 md:gap-x-12">
          {concepts.map((concept, index) => (
            <LandingReveal
              key={concept.title}
              delay={index * 0.08}
              className="md:border-l md:border-black/10 md:pl-12 md:first:border-l-0 md:first:pl-0"
            >
              <span
                aria-hidden="true"
                className="block h-px w-8 bg-accent"
              />
              <h3 className="mt-5 text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
                {concept.title}
              </h3>
              <p className="mt-3 max-w-[16rem] text-base leading-relaxed text-muted">
                {concept.copy}
              </p>
            </LandingReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
