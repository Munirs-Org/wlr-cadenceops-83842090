import type { Metadata } from "next";
import PricingComparisonTable from "../components/pricing-comparison-table";
import PricingCtaAudit from "../components/pricing-cta-audit";
import PricingHero from "../components/pricing-hero";
import PricingTiers from "../components/pricing-tiers";

export const metadata: Metadata = {
  title: "Kubernetes FinOps & Cloud Spend Control Pricing — CadenceOps",
  description:
    "Discover Kubernetes FinOps & cloud spend control pricing with CadenceOps. Transparent plans for cost visibility, rightsizing, autoscaling, and spend governance.",
};

export default function PricingPage() {
  return (
    <div className="bg-[#f8fafc] text-[#0f172a]">
      <PricingHero />
      <PricingTiers />
      <PricingComparisonTable />
      <PricingCtaAudit />
    </div>
  );
}
