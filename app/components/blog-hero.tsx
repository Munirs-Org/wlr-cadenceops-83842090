import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { GeneratedImage_a53_blog__hero_1 } from "../../components/generated-assets";

const tags = ["[COST]", "[AUTOSCALING]", "[GPU]", "[GOVERNANCE]"];

export default function BlogHero() {
  return (
    <section
      aria-labelledby="blog-hero-heading"
      className="wlr-bg-grid relative overflow-hidden bg-[#f8fafc] py-20 md:py-28"
    >
      {/* Hero background layer (generated slot) */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <GeneratedImage_a53_blog__hero_1 />
        <div className="absolute inset-0 bg-gradient-to-b from-[#f8fafc]/95 via-[#f8fafc]/85 to-[#f8fafc]" />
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

          <ul className="mt-6 flex flex-wrap items-center justify-center gap-3" aria-label="Topics">
            {tags.map((tag) => (
              <li
                key={tag}
                className="rounded-md border border-[#e2e8f0] bg-white/70 px-3 py-1 font-mono text-xs tracking-wide text-slate-600 transition-colors hover:bg-slate-100"
              >
                {tag}
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <button
              type="button"
              data-open-quote="Free cluster audit"
              data-quote-mode="demo"
              aria-haspopup="dialog"
              className="inline-flex items-center gap-2 rounded-lg bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2 disabled:opacity-50"
            >
              Start a free cluster audit
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Featured post split card */}
        <div className="mx-auto mt-14 max-w-5xl">
          <Link
            href="/blog/how-to-cut-kubernetes-finops-waste"
            className="group grid grid-cols-1 gap-6 overflow-hidden rounded-lg border border-[#e2e8f0] bg-white shadow-sm transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2 hover:shadow-md md:grid-cols-2"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden md:aspect-auto md:h-full">
              <img
                src="/assets/images/solutions__hero__background.webp"
                alt="Server rack aisle in a multi-cluster data center with blue status lights"
                loading="eager"
                decoding="sync"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col justify-center p-8 md:p-10">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#1d4ed8]">
                Featured
              </p>
              <h2 className="mt-3 text-balance text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
                How to Cut Kubernetes FinOps Waste with Precision
              </h2>
              <p className="mt-4 text-base text-slate-600">
                Discover 10 actionable strategies to identify and eliminate
                hidden cloud spend in your multi-cluster K8s environments
                across EKS, GKE, and AKS.
              </p>
              <p className="mt-6 font-mono text-xs text-slate-500">
                Author: [Admin] | Date: [Jan 15, 2024] | Read Time: [8 min]
              </p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#1d4ed8]">
                Read the article
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
