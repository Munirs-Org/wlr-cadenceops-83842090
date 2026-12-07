"use client";

import Link from "next/link";
import { GeneratedImage_a53_blog__hero_1 } from "../../components/generated-assets";

export default function BlogHero() {
  const tags = ["COST", "AUTOSCALING", "GPU", "GOVERNANCE"];

  return (
    <section
      aria-labelledby="blog-hero-heading"
      className="wlr-bg-grid relative overflow-hidden bg-[#f8fafc]"
    >
      {/* Background imagery layer (hero canvas) */}
      <div className="absolute inset-0" aria-hidden="true">
        <GeneratedImage_a53_blog__hero_1 className="absolute inset-0 h-full w-full object-cover" />
        {/* Directional edge gradient stopping partway across, fading toward text negative space */}
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#f8fafc]/95 via-[#f8fafc]/85 to-[#f8fafc]/60"
          style={{ maskImage: "linear-gradient(to bottom, black 55%, transparent 100%)", WebkitMaskImage: "linear-gradient(to bottom, black 55%, transparent 100%)" }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-20 md:px-12 md:py-28">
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
            Field notes on cost visibility, rightsizing, autoscaling, and GPU and
            spot orchestration from the platform teams running EKS, GKE, and AKS.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {tags.map((tag) => (
              <span
                key={tag}
                aria-hidden="true"
                className="font-mono text-xs tracking-widest text-slate-500 transition-colors hover:bg-slate-100"
              >
                [{tag}]
              </span>
            ))}
          </div>

          <div className="mt-8">
            <button
              type="button"
              data-open-quote="Free cluster audit"
              data-quote-mode="demo"
              aria-haspopup="dialog"
              className="rounded-[8px] bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 disabled:opacity-50"
            >
              Start a free cluster audit
            </button>
          </div>

          {/* Featured post split card */}
          <div className="mt-12 text-left">
            <Link
              href="/blog/how-to-cut-kubernetes-finops-waste"
              className="group grid grid-cols-1 gap-6 overflow-hidden rounded-[12px] border border-[#cbd5e1] bg-white p-4 transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 md:grid-cols-2 md:gap-8 md:p-6"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-[10px] bg-[#f1f5f9] md:aspect-auto md:min-h-[240px]">
                <img
                  src="/assets/images/solutions__hero__background.webp"
                  alt="Server rack aisle in a multi-cluster data center with blue status lights"
                  loading="eager"
                  decoding="sync"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>
              <div className="flex flex-col justify-center gap-3">
                <span className="inline-flex max-w-full items-center truncate font-mono text-xs uppercase tracking-[0.2em] text-[#1d4ed8]">
                  Featured
                </span>
                <h2 className="text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
                  How to Cut Kubernetes FinOps Waste with Precision
                </h2>
                <p className="text-base text-slate-600">
                  Discover 10 actionable strategies to identify and eliminate
                  hidden cloud spend in your multi-cluster K8s environments
                  across EKS, GKE, and AKS.
                </p>
                <p className="font-mono text-xs text-slate-500">
                  Author: ADMIN | Date: JAN 15, 2024 | Read Time: 8 MIN
                </p>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
