import type { Metadata } from "next";
import FeaturesPlatformHero from "../components/features-platform-hero";
import FeaturesCapabilityCostVisibility from "../components/features-capability-cost-visibility";
import FeaturesCapabilityRightsizing from "../components/features-capability-rightsizing";
import FeaturesCapabilityAutoscaling from "../components/features-capability-autoscaling";
import FeaturesCapabilityGpuSpot from "../components/features-capability-gpu-spot";
import FeaturesCapabilityGovernance from "../components/features-capability-governance";
import FeaturesTechSpecMatrix from "../components/features-tech-spec-matrix";
import FeaturesDarkCtaBand from "../components/features-dark-cta-band";
import { GeneratedImage_a53_platform__features_1 } from "../../components/generated-assets";

export const metadata: Metadata = {
  title: "Kubernetes FinOps & Cloud Spend Control Platform | CadenceOps",
  description:
    "Discover Kubernetes FinOps & cloud spend control platform features with CadenceOps. Automated cost visibility, rightsizing, autoscaling, GPU & spot orchestration, and governance. Call +1 (415) 555-0194.",
};

export default function FeaturesPage() {
  return (
    <>
      <section aria-label="Kubernetes FinOps platform hero">
        <FeaturesPlatformHero />
        <div className="mx-auto w-full max-w-6xl px-6 pb-16">
          <GeneratedImage_a53_platform__features_1 />
        </div>
      </section>
      <FeaturesCapabilityCostVisibility />
      <FeaturesCapabilityRightsizing />
      <FeaturesCapabilityAutoscaling />
      <FeaturesCapabilityGpuSpot />
      <FeaturesCapabilityGovernance />
      <FeaturesTechSpecMatrix />
      <FeaturesDarkCtaBand />
    </>
  );
}
