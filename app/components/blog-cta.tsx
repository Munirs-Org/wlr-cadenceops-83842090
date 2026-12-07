"use client";

import Link from "next/link";

export default function BlogCta() {
  return (
    <section
      id="closing-cta"
      aria-labelledby="closing-cta-heading"
      className="wlr-bg-dots w-full bg-[#f8fafc] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-slate-500">
            CadenceOps
          </p>
          <h2
            id="closing-cta-heading"
            className="mt-4 text-3xl font-semibold tracking-tight text-balance text-slate-900 md:text-5xl"
          >
            Every cluster, every dollar, accounted for
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base text-slate-600 md:text-lg">
            Automated Kubernetes FinOps that rightsizes workloads, orchestrates
            GPU and spot capacity, and governs spend across EKS, GKE, and AKS.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <button
              type="button"
              data-open-quote
              data-quote-mode="demo"
              aria-haspopup="dialog"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-lg bg-[#1d4ed8] px-6 py-3 text-base font-semibold text-[var(--primary-foreground)] transition-transform duration-150 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2 disabled:opacity-50"
            >
              Start a free cluster audit
            </button>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-lg border border-[#cbd5e1] bg-white px-6 py-3 text-base font-semibold text-slate-900 transition-colors duration-150 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2"
            >
              Contact us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
