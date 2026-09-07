import { SiteHeader } from "@/components/landing/site-header";
import { Hero } from "@/components/landing/hero";
import { RoleShowcase } from "@/components/landing/role-showcase";
import { HowItWorks } from "@/components/landing/how-it-works";
import { WalletPreview } from "@/components/landing/wallet-preview";
import { FeatureGrid } from "@/components/landing/feature-grid";
import { CtaBand } from "@/components/landing/cta-band";
import { SiteFooter } from "@/components/landing/site-footer";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <RoleShowcase />
        <HowItWorks />
        <WalletPreview />
        <FeatureGrid />
        <CtaBand />
      </main>
      <SiteFooter />
    </>
  );
}
