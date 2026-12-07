import type { Metadata } from "next";
import AboutHero from "../components/about-hero";
import AboutSplitStory from "../components/about-split-story";
import AboutBentoPillars from "../components/about-bento-pillars";
import AboutCtaAudit from "../components/about-cta-audit";

export const metadata: Metadata = {
  title: "About Cadenceops by CadenceOps - Official Site",
  description:
    "Discover about cadenceops with CadenceOps. Featuring verified standards, dedicated quality, and client care. Connect with our team online today.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <AboutSplitStory />
      <AboutBentoPillars />
      <AboutCtaAudit />
    </>
  );
}
