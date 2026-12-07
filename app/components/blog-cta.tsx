"use client";

import Link from "next/link";

export default function BlogCta() {
  return (
    <section
      aria-labelledby="blog-closing-cta-heading"
      className="wlr-bg-dots bg-background py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto grid max-w-3xl grid-cols-1 gap-6 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-slate-500">
            CadenceOps
          </p>
          <h2
            id="blog-closing-cta-heading"
            className="text-balance text-3xl font-semibold tracking-tight text-slate-900 md:text-5xl"
          >
            Every cluster, every dollar, accounted for
          </h2>
          <p className="mx-auto max-w-2xl text-base text-slate-600 md:text-lg">
            Automated Kubernetes FinOps that rightsizes workloads, orchestrates
            GPU and spot capacity, and governs spend across EKS, GKE, and AKS.
          </p>
          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              type="button"
              data-open-quote
              data-open-quote-mode="demo"
              aria-haspopup="dialog"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-lg bg-[var(--primary)] px-6 py-3 text-base font-semibold text-[var(--primary-foreground)] shadow-sm transition-transform duration-150 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 disabled:opacity-50"
            >
              Start a free cluster audit
            </button>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-lg border border-[var(--border)] bg-white px-6 py-3 text-base font-semibold text-slate-900 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              Contact us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
