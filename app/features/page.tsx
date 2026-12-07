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
  title: "Kubernetes FinOps & Cloud Spend Control Platform",
  description:
    "Discover kubernetes finops & cloud spend control platform features with CadenceOps. Providing verified quality and client care. Call us now.",
};

export default function FeaturesPage() {
  return (
    <>
      <FeaturesPlatformHero />
      <div className="mx-auto w-full max-w-6xl px-6 pb-16">
        <div className="overflow-hidden rounded-xl border border-[#cbd5e1] bg-white shadow-sm">
          <div className="aspect-[16/9] w-full">
            <GeneratedImage_a53_platform__features_1 />
          </div>
          <p className="border-t border-[#e2e8f0] bg-[#f8fafc] px-4 py-3 text-sm text-[#475569]">
            The CadenceOps cost explorer: spend by namespace, idle pod usage, and
            spot coverage in one control plane.
          </p>
        </div>
      </div>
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
