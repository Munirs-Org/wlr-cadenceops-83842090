import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function WlrTemplatesBlogOverview() {
  return (
    <section
      id="modeb-wlr-templates-blog__1-wlr-templates-blog-cadenceops"
      aria-labelledby="wlr-templates-blog-overview-heading"
      className="relative w-full overflow-hidden bg-[#f8fafc]"
    >
      {/* wlr-bg-dots: subtle slate dot-matrix fading toward the fold, hero-only */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(15,23,42,0.07) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
          maskImage:
            "radial-gradient(ellipse 90% 70% at 50% 20%, black 40%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 90% 70% at 50% 20%, black 40%, transparent 100%)",
        }}
      />

      <div className="relative mx-auto w-full max-w-6xl px-6 pb-20 pt-28 md:px-8 md:pb-28 md:pt-36">
        <p className="mb-4 inline-flex items-center rounded-full border border-[#cbd5e1] bg-white px-3 py-1 text-xs font-medium tracking-wide text-[#475569]">
          CadenceOps · Kubernetes FinOps
        </p>

        <h1
          id="wlr-templates-blog-overview-heading"
          className="max-w-3xl text-balance font-display text-4xl font-semibold leading-tight tracking-tight text-[#0f172a] md:text-5xl"
        >
          Wlr Templates/Blog | CadenceOps
        </h1>

        <h2 className="mt-4 max-w-2xl text-lg font-medium text-[#1d4ed8] md:text-xl">
          Wlr Templates/Blog — CadenceOps
        </h2>

        <p className="mt-5 max-w-[65ch] text-base leading-relaxed text-[#475569] md:text-lg">
          Practical guidance on Kubernetes cost visibility, container
          rightsizing, workload autoscaling, GPU and spot instance
          orchestration, and FinOps cloud spend governance. Every article is
          written for platform engineering teams that need every cluster and
          every dollar accounted for, with verified quality standards behind
          each recommendation.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-[#1e40af] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d4ed8]"
          >
            Get in Touch
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 whitespace-nowrap text-sm font-semibold text-[#0f172a] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d4ed8]"
          >
            Read the latest FinOps insights
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
