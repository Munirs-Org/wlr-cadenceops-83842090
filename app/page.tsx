import HomeHero from "./components/home-hero";
import HomeFeaturesBento from "./components/home-features-bento";
import HomeProcessRail from "./components/home-process-rail";
import HomeCaseStudyCards from "./components/home-case-study-cards";
import HomeCtaDarkBand from "./components/home-cta-dark-band";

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
