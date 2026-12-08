export default function HomeHero() {
  return (
    <section className="wlr-bg-dots relative w-full bg-[#f8fafc] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-center justify-center gap-8 text-center">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
            Kubernetes FinOps
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-balance text-slate-900 md:text-6xl">
            Every cluster, every dollar, accounted for
          </h1>
          <p className="mx-auto max-w-2xl text-base text-slate-600 md:text-lg">
            Automated Kubernetes FinOps that rightsizes workloads, orchestrates
            GPU and spot capacity, and governs spend across EKS, GKE, and AKS.
          </p>
          <div className="flex justify-center">
            <button
              type="button"
              data-open-quote="Free cluster audit"
              data-quote-mode="quote"
              className="inline-flex items-center justify-center rounded-lg bg-[#1d4ed8] px-6 py-3 text-base font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-[#1d4ed8]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2"
            >
              Start a free cluster audit
            </button>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 items-center gap-6 md:grid-cols-[1fr_2.4fr_1fr]">
          <div className="grid grid-cols-1 gap-6">
            <div className="rounded-xl border border-[#e2e8f0] bg-white p-6 text-center shadow-sm">
              <p className="text-3xl font-semibold tabular-nums text-slate-900">541</p>
              <p className="mt-1 text-sm text-slate-600">waste recovered</p>
            </div>
            <div className="rounded-xl border border-[#e2e8f0] bg-white p-6 text-center shadow-sm">
              <p className="text-3xl font-semibold tabular-nums text-slate-900">3326</p>
              <p className="mt-1 text-sm text-slate-600">waste recovered</p>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-[#e2e8f0] bg-white shadow-sm">
            <img
              src="/assets/images/home__hero__background.webp"
              alt="Cluster cost dashboard showing monthly Kubernetes spend by cluster"
              loading="eager"
              decoding="sync"
              className="aspect-[16/9] w-full object-cover"
            />
          </div>

          <div className="grid grid-cols-1 gap-6">
            <div className="rounded-xl border border-[#e2e8f0] bg-white p-6 text-center shadow-sm">
              <p className="text-3xl font-semibold tabular-nums text-slate-900">$00k</p>
              <p className="mt-1 text-sm text-slate-600">rightsizing actions</p>
            </div>
            <div className="rounded-xl border border-[#e2e8f0] bg-white p-6 text-center shadow-sm">
              <p className="text-3xl font-semibold tabular-nums text-slate-900">1.8K</p>
              <p className="mt-1 text-sm text-slate-600">rightsizing actions</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
