export default function HomeHero() {
  const stats = [
    { value: "541", label: "waste recovered" },
    { value: "3326", label: "waste recovered" },
    { value: "$00k", label: "rightsizing actions" },
    { value: "1.8K", label: "rightsizing actions" },
  ];

  return (
    <section className="wlr-bg-dots relative overflow-hidden bg-[#f8fafc]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(29,78,216,0.06),transparent_60%)]"
      />
      <div className="relative mx-auto max-w-7xl px-6 py-20 md:px-12 md:py-28">
        <div className="grid grid-cols-1 items-center justify-center gap-8 text-center">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
            Kubernetes FinOps
          </p>
          <h1 className="mx-auto max-w-3xl text-4xl font-semibold tracking-tight text-balance text-slate-900 md:text-6xl">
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
              className="rounded-lg bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-[#1d4ed8]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2"
            >
              Start a free cluster audit
            </button>
          </div>

          <div className="mt-6 grid grid-cols-1 items-center gap-4 md:grid-cols-[1fr_2.5fr_1fr] md:gap-6">
            <div className="grid grid-cols-2 gap-4 md:grid-cols-1">
              {stats.slice(0, 2).map((s) => (
                <div
                  key={s.value}
                  className="rounded-xl border border-[#e2e8f0] bg-white px-5 py-6 text-center shadow-sm"
                >
                  <p className="text-2xl font-semibold tabular-nums text-slate-900">
                    {s.value}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">{s.label}</p>
                </div>
              ))}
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

            <div className="grid grid-cols-2 gap-4 md:grid-cols-1">
              {stats.slice(2).map((s) => (
                <div
                  key={s.value}
                  className="rounded-xl border border-[#e2e8f0] bg-white px-5 py-6 text-center shadow-sm"
                >
                  <p className="text-2xl font-semibold tabular-nums text-slate-900">
                    {s.value}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
