import { DemoCheck } from "@/components/landing/demo-bits";
import { DemoProgress } from "@/components/landing/demo-progress";
import { LandingEyebrow } from "@/components/landing/landing-eyebrow";
import { LandingReveal } from "@/components/landing/landing-reveal";

const phases = [
  { label: "Streak logic", done: true },
  { label: "Reminders", done: true },
  { label: "Home widgets", done: false },
  { label: "App Store release", done: false },
];

export function LandingBuild() {
  return (
    <section className="border-y border-black/10 bg-surface-secondary">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 py-24 sm:py-32 lg:grid-cols-12 lg:gap-16 lg:px-8">
        <LandingReveal className="max-w-md lg:col-span-5">
          <LandingEyebrow>Build</LandingEyebrow>
          <h2 className="mt-6 text-3xl font-bold leading-[1.1] tracking-[-0.025em] text-ink sm:text-5xl">
            Make progress visible.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
            Break the work into steps. See what&apos;s done. Know what&apos;s
            left.
          </p>
        </LandingReveal>

        <LandingReveal className="lg:col-span-6 lg:col-start-7" delay={0.1}>
          <div
            aria-hidden="true"
            className="rounded border border-solid border-black/15 bg-white p-6 sm:p-8"
          >
            <ul>
              {phases.map((phase) => (
                <li
                  key={phase.label}
                  className="flex items-center justify-between gap-4 border-b border-black/10 py-4 first:pt-0"
                >
                  <span
                    className={
                      phase.done
                        ? "type-label text-ink"
                        : "type-label text-muted-2"
                    }
                  >
                    {phase.label}
                  </span>
                  <DemoCheck done={phase.done} />
                </li>
              ))}
            </ul>

            <div className="mt-7">
              <div className="flex items-baseline justify-between gap-4">
                <p className="type-label text-muted-2">
                  Progress
                </p>
                <p className="text-sm font-bold text-ink">
                  2 of 4 tasks complete
                </p>
              </div>
              <DemoProgress value={50} className="mt-3" />
            </div>
          </div>
          <p className="sr-only">
            A demonstration task list for a habit tracker app — streak logic
            and reminders complete, home widgets and the App Store release
            remaining — with two of four tasks complete.
          </p>
        </LandingReveal>
      </div>
    </section>
  );
}
