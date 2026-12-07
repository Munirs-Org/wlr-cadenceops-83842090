const steps = [
  {
    badge: "01",
    title: "Connect clusters",
    body: "Read-only agents discover every namespace, workload, and node group across accounts in minutes.",
    metric: "Clusters detected",
    metricValue: "All environments",
  },
  {
    badge: "02",
    title: "Analyze and rightsize",
    body: "Utilization telemetry is normalized into per-workload cost signals with concrete resize recommendations.",
    metric: "Potential savings",
    metricValue: "Up to 40%",
  },
  {
    badge: "03",
    title: "Govern and scale",
    body: "Policy-backed automation keeps requests, autoscaling, and spot or GPU fleets aligned to budget targets.",
    metric: "Potential rightsizing",
    metricValue: "Continuous",
  },
];

export default function HomeProcessRail() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="wlr-bg-editorial-rules w-full bg-[var(--surface-alt)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
            How it works
          </p>
          <h2
            id="how-it-works-heading"
            className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl"
          >
            From raw clusters to governed spend
          </h2>
          <p className="mt-4 text-sm text-slate-600 md:text-base">
            Connect clusters, analyze and rightsize, then govern and scale with
            policy-backed automation.
          </p>
        </div>

        <ol className="mt-12 grid grid-cols-1 gap-6 md:mt-16 md:grid-cols-3 md:gap-8">
          {steps.map((step, i) => (
            <li key={step.badge} className="relative">
              <div className="flex h-full flex-col rounded-xl border border-[var(--border)] bg-white p-6">
                <span className="mb-4 inline-flex w-fit items-center rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-xs font-semibold tabular-nums text-[var(--primary)]">
                  {step.badge}
                </span>
                <h3 className="text-lg font-semibold tracking-tight text-slate-900">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {step.body}
                </p>
                <div className="mt-6 border-t border-[var(--border)] pt-4">
                  <p className="text-xs font-medium uppercase tracking-[0.15em] text-slate-500">
                    {step.metric}
                  </p>
                  <p className="mt-1 text-sm font-semibold tabular-nums text-slate-900">
                    {step.metricValue}
                  </p>
                </div>
              </div>
              {i < steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute top-1/2 hidden h-px w-8 translate-x-full bg-[var(--border)] md:block"
                />
              )}
            </li>
          ))}
        </ol>

        <div className="mt-12">
          <button
            type="button"
            data-open-quote="Technical architecture demo"
            data-quote-mode="demo"
            className="inline-flex items-center justify-center whitespace-nowrap rounded-lg bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]"
          >
            Book a technical architecture demo
          </button>
        </div>
      </div>
    </section>
  );
}
