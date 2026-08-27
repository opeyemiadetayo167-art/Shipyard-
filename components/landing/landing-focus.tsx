import { StatusBadge } from "@/components/landing/demo-bits";
import { DemoProgress } from "@/components/landing/demo-progress";
import { LandingEyebrow } from "@/components/landing/landing-eyebrow";
import { LandingReveal } from "@/components/landing/landing-reveal";

export function LandingFocus() {
  return (
    <section className="bg-paper">
      <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32 lg:px-8">
        <LandingReveal className="mx-auto max-w-2xl text-center">
          <LandingEyebrow className="justify-center">Focus</LandingEyebrow>
          <h2 className="mt-6 text-3xl font-bold leading-[1.1] tracking-[-0.025em] text-ink sm:text-5xl">
            Know what matters now.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            Shipyard gives every project a clear current focus, so you can see
            the next important thing without losing sight of the bigger
            picture.
          </p>
        </LandingReveal>

        <LandingReveal className="mx-auto mt-14 max-w-3xl sm:mt-16" delay={0.1}>
          <div
            aria-hidden="true"
            className="rounded border border-solid border-black/15 bg-white p-7 sm:p-12"
          >
            <div className="flex items-center gap-4">
              <span className="h-px flex-1 bg-black/10" />
              <p className="type-label text-accent">
                Current focus
              </p>
              <span className="h-px flex-1 bg-black/10" />
            </div>

            <p className="mt-8 text-center text-2xl font-bold leading-tight tracking-[-0.025em] text-ink sm:mt-10 sm:text-4xl">
              Ship the beta to five users
            </p>

            <div className="mt-8 border-t border-black/10 pt-6 sm:mt-10">
              <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
                <p className="text-[15px] font-medium text-ink">
                  Client Portal
                </p>
                <div className="flex items-center gap-4">
                  <StatusBadge>In Progress</StatusBadge>
                  <span className="text-[15px] font-bold text-ink">
                    45%
                  </span>
                </div>
              </div>
              <DemoProgress value={45} className="mt-4" />
            </div>
          </div>
          <p className="sr-only">
            A demonstration of Shipyard&apos;s current focus: the Client Portal
            project, in progress and 45 percent complete, is focused on
            shipping the beta to five users.
          </p>
        </LandingReveal>
      </div>
    </section>
  );
}
