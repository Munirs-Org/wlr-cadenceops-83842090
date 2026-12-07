import Link from "next/link";
import { Plug, Gauge, ShieldCheck } from "lucide-react";

const steps = [
  {
    icon: Plug,
    title: "Connect clusters",
    description:
      "Read-only agents attach to every cluster in minutes and stream utilization, allocation, and tag data into one inventory.",
    metric: "Clusters detected",
    metricValue: "All",
  },
  {
    icon: Gauge,
    title: "Analyze and rightsize",
    description:
      "CadenceOps models real workload demand per container and surfaces rightsizing recommendations ranked by dollar impact.",
    metric: "Potential savings",
    metricValue: "Up to 40%",
  },
  {
    icon: ShieldCheck,
    title: "Govern and scale",
    description:
      "Policy-backed automation applies guardrails, autoscaling, and spot or GPU placement so savings hold as fleets grow.",
    metric: "Potential rightsizing",
    metricValue: "Continuous",
  },
];

export default function HomeProcessRail() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="wlr-bg-editorial-rules bg-[var(--surface-alt)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
            How it works
          </p>
          <h2
            id="how-it-works-heading"
            className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight text-slate-900"
          >
            From raw clusters to governed spend
          </h2>
          <p className="mt-4 text-sm text-slate-600">
            Connect clusters, analyze and rightsize, then govern and scale with
            policy-backed automation.
          </p>
        </div>

        <ol className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <li key={step.title} className="relative">
                <div className="flex h-full flex-col rounded-xl border border-[var(--border)] bg-white p-6">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--surface)] text-[var(--primary)]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 text-xs font-medium tabular-nums text-slate-600">
                      Step {index + 1}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-semibold tracking-tight text-slate-900">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600">
                    {step.description}
                  </p>
                  <div className="mt-6 border-t border-[var(--border)] pt-4">
                    <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
                      {step.metric}
                    </p>
                    <p className="mt-1 text-xl font-semibold tabular-nums text-[var(--primary)]">
                      {step.metricValue}
                    </p>
                  </div>
                </div>
                {index < steps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute top-1/2 -right-4 hidden h-px w-8 bg-[var(--border)] md:block"
                  />
                )}
              </li>
            );
          })}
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
          <Link
            href="/contact"
            className="ml-4 inline-flex items-center text-sm font-medium text-[var(--primary)] hover:underline"
          >
            Or contact the team
          </Link>
        </div>
      </div>
    </section>
  );
}
