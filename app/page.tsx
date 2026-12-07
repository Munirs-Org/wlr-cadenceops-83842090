import HomeHero from "./components/home-hero";
import HomeFeaturesBento from "./components/home-features-bento";
import HomeProcessRail from "./components/home-process-rail";
import HomeCaseStudyCards from "./components/home-case-study-cards";
import HomeCtaDarkBand from "./components/home-cta-dark-band";

export default function HomePage() {
  return (
    <>
      <style
        dangerouslySetInnerHTML={{
          __html: `
            @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=DM+Sans:wght@400;500;600;700&display=swap');
            body { background-color: #f8fafc; font-family: 'DM Sans', ui-sans-serif, system-ui, sans-serif; }
            h1, h2, h3, .font-display { font-family: 'Space Grotesk', 'DM Sans', ui-sans-serif, system-ui, sans-serif; }
          `,
        }}
      />
      <HomeHero />
      <HomeFeaturesBento />
      <HomeProcessRail />
      <HomeCaseStudyCards />
      <HomeCtaDarkBand />
    </>
  );
}
