import type { Metadata } from "next";
import WlrTemplatesCaseStudiesBentoResults from "../../components/wlr-templates-case-studies-bento-results";
import WlrTemplatesCaseStudiesCtaDark from "../../components/wlr-templates-case-studies-cta-dark";
import WlrTemplatesCaseStudiesFaqSplit from "../../components/wlr-templates-case-studies-faq-split";
import WlrTemplatesCaseStudiesHero from "../../components/wlr-templates-case-studies-hero";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "CadenceOps | Wlr Templates/Case Studies (Overview)",
  description:
    "Discover wlr templates/case studies by CadenceOps. Serving clients with reliable cadenceops solutions and verified quality standards. Call today.",
};

export default function WlrTemplatesCaseStudiesPage() {
  return (
    <>
      <WlrTemplatesCaseStudiesHero />
      <WlrTemplatesCaseStudiesBentoResults />
      <WlrTemplatesCaseStudiesFaqSplit />
      <WlrTemplatesCaseStudiesCtaDark />
    </>
  );
}