import Link from "next/link";

export default function WlrTemplatesCaseStudiesHero() {
  return (
    <section
      aria-labelledby="wlr-case-studies-hero-heading"
      className="wlr-bg-dots relative w-full bg-background py-20 md:py-28"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-6 md:grid-cols-12 md:gap-8 md:px-12">
        {/* Left copy column */}
        <div className="md:col-span-6">
          <p className="text-sm font-medium uppercase tracking-widest text-slate-500">
            Case Study
          </p>
          <h1
            id="wlr-case-studies-hero-heading"
            className="mt-4 text-4xl font-semibold tracking-tight text-slate-900 tabular-nums md:text-5xl"
          >
            Cluster Cost, Cut to Size
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 md:text-lg">
            How a multi-cluster platform team used CadenceOps to unify
            Kubernetes FinOps visibility, rightsizing, and spot orchestration
            across EKS, GKE, and AKS environments.
          </p>
          <div className="mt-8">
            <button
              type="button"
              data-open-quote="Cluster Cost"
              data-quote-mode="demo"
              className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              Start a free cluster audit
            </button>
          </div>
          <p className="mt-6 text-sm text-slate-500">
            Prefer to write to us first?{" "}
            <Link
              href="/contact"
              className="font-medium text-blue-700 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              Contact CadenceOps
            </Link>
          </p>
        </div>

        {/* Right visual slot: bordered metric placeholder card (no Track A image) */}
        <div className="md:col-span-6">
          <div className="flex h-full min-h-[280px] flex-col justify-center rounded-xl border border-border bg-surface p-8 md:p-10">
            <p className="text-sm font-medium uppercase tracking-widest text-slate-500">
              Results at a glance
            </p>
            <dl className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
              <div>
                <dt className="text-sm text-slate-600">Cost visibility</dt>
                <dd className="mt-1 text-3xl font-semibold tracking-tight text-slate-900 tabular-nums">
                  541
                </dd>
              </div>
              <div>
                <dt className="text-sm text-slate-600">Governance spend</dt>
                <dd className="mt-1 text-3xl font-semibold tracking-tight text-slate-900 tabular-nums">
                  $00k
                </dd>
              </div>
              <div>
                <dt className="text-sm text-slate-600">Rightsizing actions</dt>
                <dd className="mt-1 text-3xl font-semibold tracking-tight text-slate-900 tabular-nums">
                  1.8K
                </dd>
              </div>
            </dl>
            <p className="mt-6 text-sm leading-relaxed text-slate-600">
              Namespace and CPU/memory utilization tracking, EKS, GKE, and AKS
              rightsizing actions, and optimized workload and spot instance
              orchestration in one control plane.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
