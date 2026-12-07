const leftStats = [
  { value: "541", label: "clusters audited" },
  { value: "$40k", label: "waste recovered" },
];

const rightStats = [
  { value: "1.8K", label: "rightsizing actions" },
  { value: "3326", label: "savings recommendations" },
];

function StatTile({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white px-5 py-4 text-center shadow-sm">
      <p className="text-2xl font-semibold tabular-nums text-slate-900">{value}</p>
      <p className="mt-1 text-xs text-slate-500">{label}</p>
    </div>
  );
}

export default function HomeHero() {
  return (
    <section className="wlr-bg-dots relative w-full bg-[#f8fafc]">
      <div className="mx-auto max-w-7xl px-6 py-20 md:px-12 md:py-28">
        <div className="grid grid-cols-1 items-center justify-center gap-8 text-center">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
            Kubernetes FinOps
          </p>
          <h1 className="mx-auto max-w-3xl text-balance text-4xl font-semibold tracking-tight text-slate-900 md:text-6xl">
            Every cluster, every dollar, accounted for
          </h1>
          <p className="mx-auto max-w-2xl text-base text-slate-600 md:text-lg">
            Automated Kubernetes FinOps that rightsizes workloads, orchestrates GPU
            and spot capacity, and governs spend across EKS, GKE, and AKS.
          </p>
          <div className="flex justify-center">
            <button
              type="button"
              data-open-quote="Free cluster audit"
              data-quote-mode="quote"
              className="inline-flex items-center justify-center rounded-lg bg-[var(--color-primary)] px-6 py-3 text-sm font-semibold text-[var(--color-accent-contrast)] transition-colors hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2"
            >
              Start a free cluster audit
            </button>
          </div>

          <div className="mt-6 grid grid-cols-1 items-center gap-4 md:grid-cols-[1fr_2.5fr_1fr] md:gap-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-1">
              {leftStats.map((s) => (
                <StatTile key={s.label + s.value} value={s.value} label={s.label} />
              ))}
            </div>

            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
              <img
                src="/assets/images/home__hero__background.webp"
                alt="Cluster cost dashboard showing monthly Kubernetes spend by cluster"
                loading="eager"
                decoding="sync"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-1">
              {rightStats.map((s) => (
                <StatTile key={s.label + s.value} value={s.value} label={s.label} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
