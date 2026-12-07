import type { Metadata } from "next";
import CaseStudiesCaseStudyBento from "../components/case-studies-case-study-bento";
import CaseStudiesCtaBand from "../components/case-studies-cta-band";
import CaseStudiesHero from "../components/case-studies-hero";
import {
  GeneratedImage_a53_solutions__hero_2,
  GeneratedImage_a53_solutions__product_grid_1,
  GeneratedImage_a53_solutions__product_grid_2,
  GeneratedImage_a53_solutions__product_grid_3,
  GeneratedImage_a53_solutions__product_grid_4,
} from "@/components/generated-assets";

export const metadata: Metadata = {
  title: "Kubernetes Finops Case Studies by CadenceOps - Hub",
  description:
    "Discover kubernetes finops case studies with CadenceOps. Featuring verified standards, dedicated quality, and client care. Call our team now.",
};

export default function CaseStudiesPage() {
  return (
    <>
      <section aria-label="Case studies hero imagery" className="relative">
        <GeneratedImage_a53_solutions__hero_2 />
        <CaseStudiesHero />
      </section>
      <section aria-label="Case study highlights">
        <GeneratedImage_a53_solutions__product_grid_1 />
        <GeneratedImage_a53_solutions__product_grid_2 />
        <GeneratedImage_a53_solutions__product_grid_3 />
        <GeneratedImage_a53_solutions__product_grid_4 />
        <CaseStudiesCaseStudyBento />
      </section>
      <CaseStudiesCtaBand />
    </>
  );
}
