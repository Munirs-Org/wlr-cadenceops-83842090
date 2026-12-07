import Link from "next/link";
import { GeneratedImage_a53_about__features_1 } from "@/components/generated-assets";

export default function AboutSplitStory() {
  return (
    <section
      id="about-story"
      aria-labelledby="about-story-heading"
      className="w-full bg-[#f1f5f9] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-12">
          <div className="min-w-0 md:col-span-5">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-slate-500">
              Our Story
            </p>
            <h2
              id="about-story-heading"
              className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl"
            >
              About Cadenceops Story
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-slate-600">
              CadenceOps started inside platform teams drowning in unexplained
              cluster spend. We turned the scripts we wrote to rightsize
              workloads and orchestrate GPU and spot instances into a single
              control plane for Kubernetes FinOps.
            </p>
            <p className="mt-4 max-w-md text-base leading-relaxed text-slate-600">
              Today the same engineering discipline powers cost visibility,
              autoscaling, and spend governance for teams that refuse to guess
              where their cloud budget goes.
            </p>
            <div className="mt-8">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-lg bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-[#1e40af] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2"
              >
                Meet the team
              </Link>
            </div>
          </div>
          <div className="md:col-span-7">
            <div className="overflow-hidden rounded-lg border border-[#cbd5e1]">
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
