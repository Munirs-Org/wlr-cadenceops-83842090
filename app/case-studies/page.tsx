import type { Metadata } from "next";
import CaseStudiesHero from "../components/case-studies-hero";
import CaseStudiesCaseStudyBento from "../components/case-studies-case-study-bento";
import CaseStudiesCtaBand from "../components/case-studies-cta-band";
import { GeneratedImage_a53_solutions__hero_2 } from "../../components/generated-assets";

export const metadata: Metadata = {
  title: "Kubernetes FinOps Case Studies by CadenceOps - Hub",
  description:
    "Discover kubernetes finops case studies with CadenceOps. Featuring verified standards, dedicated quality, and client care. Call our team now.",
};

export default function CaseStudiesPage() {
  return (
    <>
      <div className="relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <GeneratedImage_a53_solutions__hero_2 className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#f8fafc] via-[#f8fafc]/85 to-transparent" />
        </div>
        <div className="relative">
          <CaseStudiesHero />
        </div>
      </div>
      <CaseStudiesCaseStudyBento />
      <CaseStudiesCtaBand />
    </>
  );
}
