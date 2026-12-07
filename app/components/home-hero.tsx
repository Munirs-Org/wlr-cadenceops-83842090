import Link from "next/link";

const leftStats = [
  { value: "541", label: "waste recovered" },
  { value: "3326", label: "waste recovered" },
];

const rightStats = [
  { value: "$00k", label: "rightsizing actions" },
  { value: "1.8K", label: "rightsizing actions" },
];

export default function HomeHero() {
  return (
    <section className="wlr-bg-dots relative w-full bg-background py-20 md:py-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(29,78,216,0.06),transparent_60%)]" />
      <div className="relative mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-center justify-center gap-8 text-center">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
            Kubernetes FinOps
          </p>
          <h1 className="text-4xl md:text-6xl font-semibold tracking-tight text-slate-900 text-balance">
            Every cluster, every dollar,
            <br className="hidden md:block" /> accounted for
          </h1>
          <p className="mx-auto max-w-2xl text-base md:text-lg text-slate-600">
            Automated Kubernetes FinOps that rightsizes workloads, orchestrates
            GPU and spot capacity, and governs spend across EKS, GKE, and AKS.
          </p>
          <div className="flex justify-center">
            <button
              type="button"
              data-open-quote="Free cluster audit"
              data-quote-mode="quote"
              className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              Start a free cluster audit
            </button>
          </div>

          <div className="mt-6 grid grid-cols-1 items-center gap-4 md:grid-cols-[1fr_2.4fr_1fr]">
            <div className="order-2 grid grid-cols-2 gap-4 md:order-1 md:grid-cols-1">
              {leftStats.map((s) => (
                <div
                  key={s.value}
                  className="rounded-xl border border-border bg-white p-5 text-center md:text-right"
                >
                  <p className="text-2xl font-semibold tabular-nums text-slate-900">
                    {s.value}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">{s.label}</p>
                </div>
              ))}
            </div>

            <div className="order-1 md:order-2">
              <div className="overflow-hidden rounded-xl border border-border bg-white shadow-sm">
                <img
                  src="/assets/images/home__hero__background.webp"
                  alt="Cluster cost dashboard showing monthly Kubernetes spend by cluster"
                  loading="eager"
                  decoding="sync"
                  className="aspect-[16/9] w-full object-cover"
                />
              </div>
            </div>

            <div className="order-3 grid grid-cols-2 gap-4 md:grid-cols-1">
              {rightStats.map((s) => (
                <div
                  key={s.value}
                  className="rounded-xl border border-border bg-white p-5 text-center md:text-left"
                >
                  <p className="text-2xl font-semibold tabular-nums text-slate-900">
                    {s.value}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          <p className="mt-4 text-sm text-slate-500">
            See how teams cut spend in{" "}
            <Link
              href="/case-studies/cluster-cost"
              className="font-medium text-primary underline-offset-4 hover:underline"
            >
              our cluster cost case study
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
