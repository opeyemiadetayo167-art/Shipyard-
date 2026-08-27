import { DemoCheck, StatusBadge } from "@/components/landing/demo-bits";
import { DemoProgress } from "@/components/landing/demo-progress";
import { ShipyardLogo } from "@/components/brand/shipyard-logo";

const tasks = [
  { label: "Plan architecture", done: true },
  { label: "Build homepage", done: true },
  { label: "Connect authentication", done: true },
  { label: "Test release", done: false },
  { label: "Ship", done: false },
];

export function HeroPreview() {
  return (
    <div>
      {/* overflow-hidden clips inner corners to the radius; the 1px border is on this same element so it still paints. */}
      <div
        aria-hidden="true"
        className="overflow-hidden rounded border border-solid border-black/15 bg-white shadow-[0_16px_40px_-24px_rgba(0,0,0,0.22)]"
      >
        <div className="flex items-stretch">
          <div className="hidden w-56 shrink-0 flex-col border-r border-black/10 bg-surface-secondary p-5 md:flex">
            <ShipyardLogo size="sm" />
            <span className="mt-8 flex flex-col gap-1 text-sm">
              <span className="rounded px-3 py-2 text-muted">
                Dashboard
              </span>
              <span className="rounded bg-accent-muted px-3 py-2 font-medium text-accent">
                Projects
              </span>
            </span>
          </div>

          <div className="min-w-0 flex-1 p-5 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="type-label text-muted-2">
                  Project
                </p>
                <p className="mt-1 text-xl font-bold tracking-[-0.02em] text-ink sm:text-2xl">
                  Website Launch
                </p>
              </div>
              <StatusBadge>In Progress</StatusBadge>
            </div>

            <div className="mt-6 rounded border border-solid border-black/10 bg-surface-secondary p-4 sm:p-5">
              <p className="type-label flex items-center gap-2 text-accent">
                <span className="h-px w-4 bg-accent" />
                Current focus
              </p>
              <p className="mt-2 text-base font-bold text-ink sm:text-lg">
                Prepare the next release
              </p>
            </div>

            <div className="mt-6">
              <div className="flex items-baseline justify-between gap-4">
                <p className="type-label text-muted-2">
                  Tasks
                </p>
                <p className="type-label text-muted-3">3 of 5 tasks</p>
              </div>
              <ul className="mt-3 divide-y divide-black/10">
                {tasks.map((task) => (
                  <li key={task.label} className="flex items-center gap-3 py-2.5">
                    <DemoCheck done={task.done} />
                    <span
                      className={
                        task.done
                          ? "text-sm text-muted line-through decoration-black/25"
                          : "text-sm font-medium text-ink"
                      }
                    >
                      {task.label}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex items-center gap-3">
                <DemoProgress value={60} className="flex-1" />
                <span className="type-label text-muted-2">60%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <p className="sr-only">
        A demonstration of the Shipyard workspace: a project called Website
        Launch marked in progress, a current focus of preparing the next
        release, and five tasks with three completed.
      </p>
    </div>
  );
}
