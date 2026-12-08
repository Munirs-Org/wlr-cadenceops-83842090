import type { Metadata } from "next";
import FeaturesPlatformHero from "../components/features-platform-hero";
import FeaturesCapabilityCostVisibility from "../components/features-capability-cost-visibility";
import FeaturesCapabilityRightsizing from "../components/features-capability-rightsizing";
import FeaturesCapabilityAutoscaling from "../components/features-capability-autoscaling";
import FeaturesCapabilityGpuSpot from "../components/features-capability-gpu-spot";
import FeaturesCapabilityGovernance from "../components/features-capability-governance";
import FeaturesTechSpecMatrix from "../components/features-tech-spec-matrix";
import FeaturesDarkCtaBand from "../components/features-dark-cta-band";
import { GeneratedImage_a53_platform__features_1 } from "@/components/generated-assets";

export const metadata: Metadata = {
  title: "Kubernetes FinOps & Cloud Spend Control Platform",
  description:
    "Discover kubernetes finops & cloud spend control platform features with CadenceOps. Providing verified quality and client care. Call us now.",
};

export default function FeaturesPage() {
  return (
    <>
      <FeaturesPlatformHero />
      <FeaturesCapabilityCostVisibility />
      <GeneratedImage_a53_platform__features_1 />
      <FeaturesCapabilityRightsizing />
      <FeaturesCapabilityAutoscaling />
      <FeaturesCapabilityGpuSpot />
      <FeaturesCapabilityGovernance />
      <FeaturesTechSpecMatrix />
      <FeaturesDarkCtaBand />
    </>
  );
}
