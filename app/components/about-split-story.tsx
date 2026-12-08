import Link from "next/link";
import { GeneratedImage_a53_about__features_1 } from "@/components/generated-assets";

export default function AboutSplitStory() {
  return (
    <section
      id="about-story"
      aria-labelledby="about-story-heading"
      className="bg-surface py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-12">
          <div className="min-w-0 md:col-span-5">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-slate-500">
              Our Story
            </p>
            <h2
              id="about-story-heading"
              className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight text-slate-900"
            >
              About Cadenceops Story
            </h2>
            <p className="mt-5 text-base text-slate-600 leading-relaxed max-w-md">
              CadenceOps started inside platform teams drowning in unexplained
              cluster spend. We turned the scripts we wrote to rightsize
              workloads and orchestrate GPU and spot instances into a single
              control plane that keeps every cluster, and every dollar,
              accounted for.
            </p>
            <div className="mt-8">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                Meet the team
              </Link>
            </div>
          </div>
          <div className="min-w-0 md:col-span-7">
            <div className="overflow-hidden rounded-lg border border-border bg-white">
              <div className="aspect-[16/10] w-full">
                <GeneratedImage_a53_about__features_1 />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
