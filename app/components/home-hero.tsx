const leftStats = [
  { value: "541", label: "clusters audited" },
  { value: "$40k", label: "waste recovered" },
];

const rightStats = [
  { value: "1.8K", label: "rightsizing actions" },
  { value: "3326", label: "savings recommendations" },
];

const months = ["Jan 23", "Apr 23", "Jul 23", "Oct 23", "Jan 24", "Apr 24", "Jul 24", "Oct 24"];
const bars = [
  [22, 8, 5],
  [30, 10, 6],
  [26, 9, 7],
  [34, 12, 6],
  [40, 14, 8],
  [36, 12, 7],
  [30, 10, 6],
  [28, 9, 6],
];
const series = [
  { name: "Production", color: "#1d4ed8" },
  { name: "Staging", color: "#0ea5e9" },
  { name: "Batch", color: "#f59e0b" },
];

function StatTile({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white px-5 py-4 text-center shadow-sm">
      <p className="text-2xl font-semibold tabular-nums text-slate-900">{value}</p>
      <p className="mt-1 text-xs text-slate-500">{label}</p>
    </div>
  );
}

function ClusterCostDashboard() {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3">
        <p className="text-sm font-semibold text-slate-900">Cluster cost dashboard</p>
        <span className="rounded-md border border-slate-200 px-2.5 py-1 text-xs text-slate-500">
          Monthly
        </span>
      </div>
      <div className="px-5 py-4">
        <div className="flex h-40 items-end gap-3" role="img" aria-label="Stacked bar chart of monthly Kubernetes spend by cluster">
          {bars.map((bar, i) => {
            const total = bar.reduce((a, b) => a + b, 0);
            return (
              <div key={i} className="flex h-full flex-1 flex-col justify-end gap-0.5">
                {bar.map((seg, j) => (
                  <div
                    key={j}
                    style={{ height: `${(seg / 54) * 100}%`, backgroundColor: series[j].color }}
                    className="w-full rounded-sm"
                  />
                ))}
                <span className="sr-only">{`$${total}M`}</span>
              </div>
            );
          })}
        </div>
        <div className="mt-2 flex justify-between text-[10px] tabular-nums text-slate-400">
          {months.map((m) => (
            <span key={m}>{m}</span>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-4 border-t border-slate-100 pt-3">
          {series.map((s) => (
            <span key={s.name} className="inline-flex items-center gap-1.5 text-xs text-slate-600">
              <span className="h-2 w-2 rounded-sm" style={{ backgroundColor: s.color }} aria-hidden />
              {s.name}
            </span>
          ))}
        </div>
      </div>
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
              className="inline-flex items-center justify-center rounded-lg bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-[#1e40af] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2"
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

            <ClusterCostDashboard />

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
