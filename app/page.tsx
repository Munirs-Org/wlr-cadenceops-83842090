import type { Metadata } from "next";
import HomeCaseStudyCards from "./components/home-case-study-cards";
import HomeCtaDarkBand from "./components/home-cta-dark-band";
import HomeFeaturesBento from "./components/home-features-bento";
import HomeHero from "./components/home-hero";
import HomeProcessRail from "./components/home-process-rail";

export const metadata: Metadata = {
  title: "Kubernetes Finops by CadenceOps - Official Site",
  description:
    "Discover kubernetes finops with CadenceOps. Featuring verified standards, dedicated quality, and client care. Connect with our studio today.",
};

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeFeaturesBento />
      <HomeProcessRail />
      <HomeCaseStudyCards />
      <HomeCtaDarkBand />
    </>
  );
}
