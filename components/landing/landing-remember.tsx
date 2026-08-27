import { LandingEyebrow } from "@/components/landing/landing-eyebrow";
import { LandingReveal } from "@/components/landing/landing-reveal";

const logEntries = [
  { date: "Aug 20", text: "Moved the API to the edge runtime" },
  { date: "Aug 18", text: "Cut team accounts from the first release" },
  { date: "Aug 15", text: "First deploy to production" },
];

export function LandingRemember() {
  return (
    <section className="bg-paper">
      <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32 lg:px-8">
        <LandingReveal className="max-w-2xl">
          <LandingEyebrow>Remember</LandingEyebrow>
          <h2 className="mt-6 text-3xl font-bold leading-[1.1] tracking-[-0.025em] text-ink sm:text-5xl">
            <span className="block">The work has a history.</span>
            <span className="block">Keep it.</span>
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            Remember the decisions, experiments, and changes that shaped the
            project.
          </p>
        </LandingReveal>

        <div className="mt-16 grid gap-12 sm:mt-20 lg:grid-cols-12 lg:gap-0">
          <LandingReveal className="lg:col-span-5" delay={0.05}>
            <div
              aria-hidden="true"
              className="rounded border border-solid border-black/15 bg-white p-6 sm:p-7"
            >
              <p className="type-label text-muted-2">
                Notes
              </p>
              <p className="mt-3 text-lg font-bold tracking-[-0.02em] text-ink">
                Release decisions
              </p>
              <div className="mt-4 border-l-2 border-accent/30 pl-4">
                <p className="text-[15px] leading-relaxed text-muted">
                  Ship small.
                  <br />
                  Ship often.
                </p>
              </div>
              <div className="mt-4 border-l-2 border-black/10 pl-4">
                <p className="text-[15px] leading-relaxed text-muted">
                  Keep authentication simple for the first release.
                </p>
              </div>
            </div>
          </LandingReveal>

          <LandingReveal
            className="lg:col-span-6 lg:col-start-7 lg:border-l lg:border-black/10 lg:pl-16"
            delay={0.15}
          >
            <div aria-hidden="true">
              <p className="type-label text-muted-2">
                Development log
              </p>
              <ol className="relative mt-6">
                <span
                  aria-hidden="true"
                  className="absolute bottom-2 left-[3px] top-2 w-px bg-black/10"
                />
                {logEntries.map((entry, index) => (
                  <li
                    key={entry.date}
                    className="relative flex gap-5 pb-8 last:pb-0"
                  >
                    <span
                      className={
                        index === 0
                          ? "relative z-10 mt-1.5 h-[7px] w-[7px] shrink-0 rounded-sm bg-accent"
                          : "relative z-10 mt-1.5 h-[7px] w-[7px] shrink-0 rounded-sm border border-black/10 bg-white"
                      }
                    />
                    <div>
                      <p className="type-label text-muted-3">
                        {entry.date}
                      </p>
                      <p className="mt-1 text-[15px] font-medium text-ink">
                        {entry.text}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </LandingReveal>
        </div>
        <p className="sr-only">
          Demonstration content: a project note titled release decisions and a
          development log with dated entries.
        </p>
      </div>
    </section>
  );
}
