import Link from "next/link";

import { LandingCta } from "@/components/landing/landing-cta";
import { LandingReveal } from "@/components/landing/landing-reveal";

export function LandingFinalCta() {
  return (
    <section className="border-t border-black/10 bg-white">
      <LandingReveal>
        <div className="mx-auto flex max-w-3xl flex-col items-center px-6 py-24 text-center sm:py-32">
          <h2 className="text-4xl font-bold leading-[1.08] tracking-[-0.025em] text-ink sm:text-6xl">
            <span className="block">Have something</span>
            <span className="block">you&apos;re building?</span>
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-muted sm:text-lg">
            Give the work a place to live.
          </p>
          <div className="mt-10">
            <LandingCta href="/signup" size="lg">
              Get started
              <span aria-hidden="true">&rarr;</span>
            </LandingCta>
          </div>
          <p className="mt-6 text-sm text-muted">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-medium text-accent underline decoration-accent/30 underline-offset-4 transition-colors hover:text-accent-hover hover:decoration-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Sign in
            </Link>
          </p>
        </div>
      </LandingReveal>
    </section>
  );
}
