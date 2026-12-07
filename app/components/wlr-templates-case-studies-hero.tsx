import Link from "next/link";
import { ArrowRight, Boxes, DollarSign, SlidersHorizontal } from "lucide-react";

export default function WlrTemplatesCaseStudiesHero() {
  return (
    <section
      aria-labelledby="cluster-cost-hero-heading"
      className="wlr-bg-dots relative w-full bg-[#f8fafc]"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-6 py-20 md:grid-cols-12 md:gap-8 md:px-12 md:py-28 lg:min-h-[85svh] lg:content-center">
        {/* Left copy column */}
        <div className="md:col-span-6">
          <p className="text-sm font-medium uppercase tracking-widest text-slate-500">
            Case Study
          </p>
          <h1
            id="cluster-cost-hero-heading"
            className="mt-4 text-4xl font-semibold tracking-tight text-slate-900 tabular-nums md:text-5xl"
          >
            Cluster Cost, Cut to Size
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 md:text-lg">
            How a multi-cluster platform team used CadenceOps to unify
            Kubernetes FinOps visibility, rightsizing, and spot orchestration
            across EKS, GKE, and AKS environments.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              data-open-quote="Cluster Cost Audit"
              data-quote-mode="demo"
              className="inline-flex items-center gap-2 rounded-lg bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              Start a free cluster audit
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg border border-[#cbd5e1] bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              Book a technical architecture demo
            </Link>
          </div>
        </div>

        {/* Right visual slot: bordered metric placeholder card (no Track A image) */}
        <div className="md:col-span-6">
          <div className="rounded-xl border border-[#cbd5e1] bg-white p-6 md:p-8">
            <p className="text-sm font-medium uppercase tracking-widest text-slate-500">
              Program outcomes
            </p>
            <dl className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
              <div>
                <dt className="sr-only">Cost visibility</dt>
                <dd className="flex items-center gap-2 text-3xl font-semibold tracking-tight text-slate-900 tabular-nums">
                  <Boxes className="h-5 w-5 text-[#1d4ed8]" aria-hidden="true" />
                  541
                </dd>
                <p className="mt-1 text-sm font-medium text-slate-700">
                  cost visibility
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Namespace and CPU/Mem utilization tracking
                </p>
              </div>
              <div>
                <dt className="sr-only">Governance spend</dt>
                <dd className="flex items-center gap-2 text-3xl font-semibold tracking-tight text-slate-900 tabular-nums">
                  <DollarSign className="h-5 w-5 text-[#1d4ed8]" aria-hidden="true" />
                  $00k
                </dd>
                <p className="mt-1 text-sm font-medium text-slate-700">
                  governance spend
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  EKS, GKE, AKS rightsizing actions
                </p>
              </div>
              <div>
                <dt className="sr-only">Rightsizing actions</dt>
                <dd className="flex items-center gap-2 text-3xl font-semibold tracking-tight text-slate-900 tabular-nums">
                  <SlidersHorizontal
                    className="h-5 w-5 text-[#1d4ed8]"
                    aria-hidden="true"
                  />
                  1.8K
                </dd>
                <p className="mt-1 text-sm font-medium text-slate-700">
                  rightsizing actions
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Optimized workload and spot instance orchestration
                </p>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
