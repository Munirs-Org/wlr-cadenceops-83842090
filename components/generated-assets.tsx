"use client";

import type React from "react";

/* A53: images GENERATED during the run by the image-generation capability
 * (R5) — provider, prompt, validation and moderation lineage live in the
 * AssetArtifact rows and s3_run.image_asset audits, never in this file. */

export function GeneratedImage_a53_about__features_1(props?: { className?: string; style?: React.CSSProperties; priority?: boolean; [key: string]: unknown }) {
  const mergedClass = props?.className ? `a53-generated-asset ${props.className}` : "a53-generated-asset aspect-[4/3] overflow-hidden rounded-sm";
  return (
    <div data-a53-slot="a53-about__features-1" className={mergedClass} style={props?.style}>
      <ImportedGeneratedImage src="/generated/a53-about__features-1.jpg" alt="Platform engineer workstation with multi-monitor terminals showing cluster dashboards, macro PCB boards on desk, warm/co" />
    </div>
  );
}
export { GeneratedImage_a53_about__features_1 as GeneratedImage_about__features_1 };

export function GeneratedImage_a53_platform__features_1(props?: { className?: string; style?: React.CSSProperties; priority?: boolean; [key: string]: unknown }) {
  const mergedClass = props?.className ? `a53-generated-asset ${props.className}` : "a53-generated-asset aspect-[4/3] overflow-hidden rounded-sm";
  return (
    <div data-a53-slot="a53-platform__features-1" className={mergedClass} style={props?.style}>
      <ImportedGeneratedImage src="/generated/a53-platform__features-1.jpg" alt="CadenceOps Cost Explorer dashboard UI: donut of cost by namespace, stacked area cost by namespace, pod idle usage bars, " />
    </div>
  );
}
export { GeneratedImage_a53_platform__features_1 as GeneratedImage_platform__features_1 };

export function GeneratedImage_a53_solutions__hero_2(props?: { className?: string; style?: React.CSSProperties; priority?: boolean; [key: string]: unknown }) {
  const mergedClass = props?.className ? `a53-generated-asset ${props.className}` : "a53-generated-asset w-full h-full overflow-hidden";
  return (
    <div data-a53-slot="a53-solutions__hero-2" className={mergedClass} style={props?.style}>
      <ImportedGeneratedImage src="/generated/a53-solutions__hero-2.jpg" alt="Hands-on-laptop close-up, engineer typing kubectl commands, shallow depth of field, cool slate grade" />
    </div>
  );
}
export { GeneratedImage_a53_solutions__hero_2 as GeneratedImage_solutions__hero_2 };

export function GeneratedImage_a53_blog__hero_1(props?: { className?: string; style?: React.CSSProperties; priority?: boolean; [key: string]: unknown }) {
  const mergedClass = props?.className ? `a53-generated-asset ${props.className}` : "a53-generated-asset w-full h-full overflow-hidden";
  return (
    <div data-a53-slot="a53-blog__hero-1" className={mergedClass} style={props?.style}>
      <ImportedGeneratedImage src="/generated/a53-blog__hero-1.jpg" alt="Data center rack aisle with blue status LEDs, cool slate grade with one warm ceiling highlight, shallow depth of field" />
    </div>
  );
}
export { GeneratedImage_a53_blog__hero_1 as GeneratedImage_blog__hero_1 };

function GeneratedAssetsDefault(props?: { className?: string; style?: React.CSSProperties; [key: string]: unknown }): React.ReactElement | null {
  return <GeneratedImage_a53_about__features_1 {...props} />;
}
Object.assign(GeneratedAssetsDefault, {
  GeneratedImage_a53_about__features_1,
  GeneratedImage_a53_platform__features_1,
  GeneratedImage_a53_solutions__hero_2,
  GeneratedImage_a53_blog__hero_1,
});
export default GeneratedAssetsDefault;

function ImportedGeneratedImage({ src, alt }: { src: string; alt: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- deterministic bytes committed beside this file; no optimizer dependency
    <img src={src} alt={alt} decoding="async" className="h-full w-full object-cover" />
  );
}
