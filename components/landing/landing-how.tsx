import type { ReactNode } from "react";

import { DemoCheck, StatusBadge } from "@/components/landing/demo-bits";
import { DemoProgress } from "@/components/landing/demo-progress";
import { LandingEyebrow } from "@/components/landing/landing-eyebrow";
import { LandingReveal } from "@/components/landing/landing-reveal";

function DemoShell({ children }: { children: ReactNode }) {
  return (
    <div
      aria-hidden="true"
      className="rounded border border-solid border-black/15 bg-surface-secondary p-6 sm:p-7"
    >
      {children}
    </div>
  );
}

function DemoLabel({ children }: { children: ReactNode }) {
  return (
    <p className="type-label text-muted-2">
      {children}
    </p>
  );
}

function CreateDemo() {
  return (
    <DemoShell>
      <div className="flex items-start justify-between gap-4">
        <div>
          <DemoLabel>Project</DemoLabel>
          <p className="mt-1.5 text-lg font-bold tracking-[-0.02em] text-ink">
            Portfolio Rebuild
          </p>
        </div>
        <StatusBadge tone="neutral">Planning</StatusBadge>
      </div>
      <div className="mt-5 flex items-center gap-3">
        <div className="h-[5px] flex-1 rounded bg-track" />
        <span className="type-label text-muted-3">Just created</span>
      </div>
    </DemoShell>
  );
}

function FocusDemo() {
  return (
    <DemoShell>
      <p className="type-label flex items-center gap-2 text-accent">
        <span className="h-px w-4 bg-accent" />
        Current focus
      </p>
      <p className="mt-3 text-xl font-bold tracking-[-0.02em] text-ink sm:text-2xl">
        Design the case study layout
      </p>
      <p className="mt-2 text-sm text-muted">
        One clear next step for the project.
      </p>
    </DemoShell>
  );
}

function BuildDemo() {
  return (
    <DemoShell>
      <div className="flex items-baseline justify-between gap-4">
        <DemoLabel>Tasks</DemoLabel>
        <p className="text-sm font-bold text-ink">2 / 4 complete</p>
      </div>
      <DemoProgress value={50} className="mt-4" />
      <ul className="mt-5 space-y-2.5">
        <li className="flex items-center gap-3">
          <DemoCheck done />
          <span className="text-sm text-muted line-through decoration-black/25">
            Design the case study layout
          </span>
        </li>
        <li className="flex items-center gap-3">
          <DemoCheck done={false} />
          <span className="text-sm font-medium text-ink">
            Write the first case study
          </span>
        </li>
      </ul>
    </DemoShell>
  );
}

function ShipDemo() {
  return (
    <DemoShell>
      <div className="flex items-start justify-between gap-4">
        <div>
          <DemoLabel>Status</DemoLabel>
          <p className="mt-1.5 flex items-center gap-2.5 text-lg font-bold tracking-[-0.02em] text-ink">
            <span className="flex h-5 w-5 items-center justify-center rounded bg-accent">
              <svg viewBox="0 0 12 12" className="h-2.5 w-2.5 text-white">
                <path
                  d="M2.5 6.3 L5 8.6 L9.5 3.4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            Shipped
          </p>
        </div>
        <span className="text-sm font-bold text-ink">100%</span>
      </div>
      <DemoProgress value={100} className="mt-5" />
    </DemoShell>
  );
}

const stages = [
  {
    index: "01",
    name: "Create",
    title: "Give the work a home.",
    copy: "Create a project for the thing you're building and set its status. No boards to configure, nothing to set up.",
    demo: <CreateDemo />,
  },
  {
    index: "02",
    name: "Focus",
    title: "Choose what matters next.",
    copy: "Set a single current focus so the next important step is always in front of you.",
    demo: <FocusDemo />,
  },
  {
    index: "03",
    name: "Build",
    title: "Break it into steps.",
    copy: "Add tasks, check them off, and watch progress move as the work gets done.",
    demo: <BuildDemo />,
  },
  {
    index: "04",
    name: "Ship",
    title: "Mark it shipped.",
    copy: "Close the loop, keep the history, and start the next thing.",
    demo: <ShipDemo />,
  },
];

export function LandingHow() {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-24 border-t border-black/10 bg-white"
    >
      <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32 lg:px-8">
        <LandingReveal className="max-w-2xl">
          <LandingEyebrow>How it works</LandingEyebrow>
          <h2 className="mt-6 text-3xl font-bold leading-[1.1] tracking-[-0.025em] text-ink sm:text-5xl">
            From idea to shipped.
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            One simple workflow, from the first note to the finished release.
          </p>
        </LandingReveal>

        <div className="mt-14 sm:mt-16">
          {stages.map((stage) => (
            <LandingReveal
              key={stage.index}
              className="grid gap-8 border-t border-black/10 py-12 sm:py-14 lg:grid-cols-12 lg:items-center lg:gap-12"
            >
              <div className="lg:col-span-5">
                <p className="type-label text-accent">
                  {stage.index} &mdash; {stage.name}
                </p>
                <h3 className="mt-4 text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
                  {stage.title}
                </h3>
                <p className="mt-3 max-w-md text-base leading-relaxed text-muted">
                  {stage.copy}
                </p>
              </div>
              <div className="lg:col-span-6 lg:col-start-7">{stage.demo}</div>
            </LandingReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
