import { MarketingNav } from "@/components/marketing/marketing-nav";
import { HeroOrbit } from "@/components/marketing/hero-orbit";
import { RolePillars } from "@/components/marketing/role-pillars";
import { FeatureStrip } from "@/components/marketing/feature-strip";
import { MarketingFooter } from "@/components/marketing/marketing-footer";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-surface-bg">
      <MarketingNav />
      <HeroOrbit />
      <FeatureStrip />
      <RolePillars />
      <MarketingFooter />
    </main>
  );
}
