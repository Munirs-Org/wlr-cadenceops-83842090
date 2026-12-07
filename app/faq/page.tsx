import type { Metadata } from "next";
import FaqAccordion from "../components/faq-accordion";
import FaqCtaForm from "../components/faq-cta-form";
import FaqHero from "../components/faq-hero";
import FaqIndex from "../components/faq-index";
import FaqSupportCta from "../components/faq-support-cta";

export const metadata: Metadata = {
  title: "CadenceOps | Kubernetes Finops FAQ (Official Site)",
  description:
    "Discover kubernetes finops faq with CadenceOps. Featuring verified standards, dedicated quality, and client care. Explore more details today.",
};

export default function FaqPage() {
  return (
    <>
      <FaqHero />
      <FaqIndex />
      <FaqAccordion />
      <FaqSupportCta />
      <FaqCtaForm />
    </>
  );
}
