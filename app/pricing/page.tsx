import type { Metadata } from "next";
import PricingHero from "../components/pricing-hero";
import PricingTiers from "../components/pricing-tiers";
import PricingComparisonTable from "../components/pricing-comparison-table";
import PricingCtaAudit from "../components/pricing-cta-audit";

export const metadata: Metadata = {
  title: "Kubernetes Finops & Cloud Spend Control Pricing — HQ",
  description:
    "Discover kubernetes finops & cloud spend control pricing with CadenceOps. Providing trusted solutions, reliable support, and client care. Call us now.",
};

export default function PricingPage() {
  return (
    <>
      <PricingHero />
      <PricingTiers />
      <PricingComparisonTable />
      <PricingCtaAudit />
    </>
  );
}
