import { LandingAudience } from "@/components/landing/landing-audience";
import { LandingBuild } from "@/components/landing/landing-build";
import { LandingFinalCta } from "@/components/landing/landing-final-cta";
import { LandingFocus } from "@/components/landing/landing-focus";
import { LandingFooter } from "@/components/landing/landing-footer";
import { LandingHeader } from "@/components/landing/landing-header";
import { LandingHero } from "@/components/landing/landing-hero";
import { LandingHow } from "@/components/landing/landing-how";
import { LandingRemember } from "@/components/landing/landing-remember";
import { LandingStatement } from "@/components/landing/landing-statement";
import { LandingWhat } from "@/components/landing/landing-what";

export default function HomePage() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-paper">
      <LandingHeader />
      <main>
        <LandingHero />
        <LandingWhat />
        <LandingHow />
        <LandingStatement />
        <LandingFocus />
        <LandingBuild />
        <LandingRemember />
        <LandingAudience />
        <LandingFinalCta />
      </main>
      <LandingFooter />
    </div>
  );
}
