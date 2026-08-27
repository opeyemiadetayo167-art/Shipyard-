import { LandingEyebrow } from "@/components/landing/landing-eyebrow";
import { LandingReveal } from "@/components/landing/landing-reveal";

const audiences = [
  {
    title: "Side projects",
    copy: "Keep an idea moving after work.",
  },
  {
    title: "Startups",
    copy: "Keep the team aligned around what matters.",
  },
  {
    title: "Independent builders",
    copy: "Keep projects organized without heavyweight project management.",
  },
  {
    title: "Creative work",
    copy: "Keep decisions, tasks, and progress together.",
  },
];

export function LandingAudience() {
  return (
    <section className="border-t border-black/10 bg-paper">
      <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32 lg:px-8">
        <LandingReveal className="max-w-2xl">
          <LandingEyebrow>Made for builders</LandingEyebrow>
          <h2 className="mt-6 text-3xl font-bold leading-[1.1] tracking-[-0.025em] text-ink sm:text-5xl">
            <span className="block">For people building</span>
            <span className="block">something of their own.</span>
          </h2>
        </LandingReveal>

        <div className="mt-14 border-t border-black/10 sm:mt-16">
          {audiences.map((audience, index) => (
            <LandingReveal
              key={audience.title}
              delay={index * 0.05}
              className="grid gap-1.5 border-b border-black/10 py-7 sm:grid-cols-12 sm:items-baseline sm:gap-8 sm:py-8"
            >
              <h3 className="text-xl font-bold tracking-[-0.02em] text-ink sm:col-span-4 sm:text-2xl">
                {audience.title}
              </h3>
              <p className="text-base leading-relaxed text-muted sm:col-span-7 sm:col-start-6">
                {audience.copy}
              </p>
            </LandingReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
