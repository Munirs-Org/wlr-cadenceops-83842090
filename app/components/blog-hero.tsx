import Link from "next/link";
import { GeneratedImage_a53_blog__hero_1 } from "@/components/generated-assets";

const topicTags = ["[COST]", "[AUTOSCALING]", "[GPU]", "[GOVERNANCE]"];

export default function BlogHero() {
  return (
    <section
      id="blog-hero"
      aria-labelledby="blog-hero-heading"
      className="wlr-bg-grid relative w-full bg-background py-20 md:py-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(29,78,216,0.06),transparent_65%)]" />
      <div className="pointer-events-none absolute inset-0 z-0">
        <GeneratedImage_a53_blog__hero_1 />
      </div>
      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto max-w-5xl text-center">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-slate-500">
            CadenceOps Engineering Journal
          </p>
          <h1
            id="blog-hero-heading"
            className="mt-4 text-balance text-4xl font-semibold tracking-tight text-slate-900 md:text-6xl"
          >
            Kubernetes FinOps Blog
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base text-slate-600 md:text-lg">
            Field notes on cost visibility, rightsizing, autoscaling, and GPU
            and spot orchestration from the platform teams running EKS, GKE,
            and AKS at scale.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            {topicTags.map((tag) => (
              <span
                key={tag}
                aria-hidden="true"
                className="rounded-md border border-border bg-surface px-3 py-1 font-mono text-xs text-slate-600 transition-colors hover:bg-slate-100"
              >
                {tag}
              </span>
            ))}
          </div>
          <div className="mt-8">
            <button
              type="button"
              data-open-quote="Free cluster audit"
              data-quote-mode="demo"
              aria-haspopup="dialog"
              className="inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 disabled:opacity-50"
            >
              Start a free cluster audit
            </button>
          </div>
        </div>

        <div className="mt-14">
          <Link
            href="/blog/how-to-cut-kubernetes-finops-waste"
            className="group block overflow-hidden rounded-lg border border-border bg-surface shadow-sm transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 hover:shadow-md"
          >
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="relative aspect-[16/10] w-full overflow-hidden md:aspect-auto md:min-h-[320px]">
                <img
                  src="/assets/images/solutions__hero__background.webp"
                  alt="Server rack aisle in a multi-cluster data center with blue status lights"
                  loading="eager"
                  decoding="sync"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-center px-6 pb-8 md:px-8 md:py-10">
                <span className="mb-3 inline-flex w-fit rounded-md bg-blue-50 px-2.5 py-1 font-mono text-xs uppercase tracking-[0.15em] text-blue-700">
                  Featured
                </span>
                <h2 className="text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
                  How to Cut Kubernetes FinOps Waste with Precision
                </h2>
                <p className="mt-3 max-w-md text-sm text-slate-600 md:text-base">
                  Discover 10 actionable strategies to identify and eliminate
                  hidden cloud spend in your multi-cluster K8s environments
                  across EKS, GKE, and AKS.
                </p>
                <p className="mt-5 font-mono text-xs text-slate-500">
                  Author: [ADMIN] | Date: [JAN 15, 2024] | Read Time: [8 MIN]
                </p>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
