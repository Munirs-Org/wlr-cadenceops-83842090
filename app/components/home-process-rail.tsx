import { Badge } from "@/components/ui/badge";

const steps = [
  {
    step: "01",
    title: "Connect clusters",
    body: "Read-only agents discover every workload, namespace, and node group across accounts in minutes.",
    metric: "clusters detected",
  },
  {
    step: "02",
    title: "Analyze and rightsize",
    body: "Usage telemetry is normalized into per-workload cost so overprovisioned containers surface immediately.",
    metric: "potential savings %",
  },
  {
    step: "03",
    title: "Govern and scale",
    body: "Policy-backed automation keeps requests aligned with real demand as fleets grow and shift.",
    metric: "potential rightsizing %",
  },
];

export default function HomeProcessRail() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="wlr-bg-editorial-rules bg-white py-20 md:py-28"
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
          <p className="mt-4 text-sm text-slate-600">
            Connect clusters, analyze and rightsize, then govern and scale with
            policy-backed automation.
          </p>
        </div>

        <ol className="mt-12 grid grid-cols-1 gap-6 md:mt-16 md:grid-cols-3 md:gap-8">
          {steps.map((s, i) => (
            <li key={s.step} className="relative">
              <div className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-6">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-slate-900 text-sm font-semibold tabular-nums text-white">
                    {s.step}
                  </span>
                  <span
                    aria-hidden="true"
                    className="hidden h-px flex-1 bg-slate-200 md:block"
                  />
                </div>
                <h3 className="mt-5 text-lg font-semibold tracking-tight text-slate-900">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {s.body}
                </p>
                <div className="mt-6 pt-2">
                  <Badge variant="secondary" className="tabular-nums">
                    {s.metric}
                  </Badge>
                </div>
              </div>
              {i < steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute right-[-16px] top-1/2 hidden h-px w-4 bg-slate-200 md:block"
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
            className="inline-flex items-center justify-center whitespace-nowrap rounded-lg bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-blue-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]"
          >
            Book a technical architecture demo
          </button>
        </div>
      </div>
    </section>
  );
}
