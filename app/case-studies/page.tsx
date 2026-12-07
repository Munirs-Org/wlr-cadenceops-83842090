import type { Metadata } from "next";
import CaseStudiesHero from "../components/case-studies-hero";
import CaseStudiesCaseStudyBento from "../components/case-studies-case-study-bento";
import CaseStudiesCtaBand from "../components/case-studies-cta-band";
import { GeneratedImage_a53_solutions__hero_2 } from "@/components/generated-assets";

export const metadata: Metadata = {
  title: "Kubernetes Finops Case Studies by CadenceOps - Hub",
  description:
    "Discover kubernetes finops case studies with CadenceOps. Featuring verified standards, dedicated quality, and client care. Call our team now.",
};

export default function CaseStudiesPage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10" aria-hidden="true">
          <GeneratedImage_a53_solutions__hero_2 />
        </div>
        <CaseStudiesHero />
      </section>
      <CaseStudiesCaseStudyBento />
      <CaseStudiesCtaBand />
    </>
  );
}
