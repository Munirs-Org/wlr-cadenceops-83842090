import type { Metadata } from "next";
import CaseStudiesHero from "../components/case-studies-hero";
import CaseStudiesCaseStudyBento from "../components/case-studies-case-study-bento";
import CaseStudiesCtaBand from "../components/case-studies-cta-band";

export const metadata: Metadata = {
  title: "Kubernetes Finops Case Studies by CadenceOps - Hub",
  description:
    "Discover kubernetes finops case studies with CadenceOps. Featuring verified standards, dedicated quality, and client care. Call our team now.",
};

export default function CaseStudiesPage() {
  return (
    <>
      <CaseStudiesHero />
      <CaseStudiesCaseStudyBento />
      <CaseStudiesCtaBand />
    </>
  );
}
