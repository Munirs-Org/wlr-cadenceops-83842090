import Link from "next/link";
import { ArrowRight, Plug, Gauge, ShieldCheck } from "lucide-react";

const steps = [
  {
    n: "01",
    title: "Connect clusters",
    body: "Point CadenceOps at any Kubernetes cluster or cloud account. Read-only discovery maps namespaces, workloads, and spend in minutes.",
    metric: "Clusters detected",
    metricValue: "First pass in under 10 minutes",
    icon: Plug,
  },
  {
    n: "02",
    title: "Analyze and rightsize",
    body: "Continuous utilization analysis flags over-provisioned containers and idle capacity, then generates safe rightsizing recommendations.",
    metric: "Potential savings",
    metricValue: "Typical teams find 30-40% waste",
    icon: Gauge,
  },
  {
    n: "03",
    title: "Govern and scale",
    body: "Policy-backed guardrails enforce budgets, automate autoscaling, and keep GPU and spot fleets efficient as workloads grow.",
    metric: "Potential rightsizing",
    metricValue: "Enforced continuously by policy",
    icon: ShieldCheck,
  },
];

export default function HomeProcessRail() {
  return (
    <section
      id="how-it-works"
      className="wlr-bg-editorial-rules bg-[var(--surface-alt)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
            How it works
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
            From raw clusters to governed spend
          </h2>
          <p className="mt-4 text-sm text-slate-600 md:text-base">
            Connect clusters, analyze and rightsize, then govern and scale with
            policy-backed automation.
          </p>
        </div>

        <ol className="mt-12 grid grid-cols-1 gap-6 md:mt-16 md:grid-cols-3 md:gap-8">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <li key={step.n} className="relative">
                <div className="flex h-full flex-col rounded-xl border border-[var(--border)] bg-white p-6">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--surface)] text-[var(--primary)]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-medium tabular-nums tracking-[0.2em] text-slate-500">
                      {step.n}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-semibold tracking-tight text-slate-900">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600">{step.body}</p>
                  <div className="mt-6 border-t border-[var(--border)] pt-4">
                    <span className="inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs font-medium text-slate-700">
                      <span className="tabular-nums">{step.metric}</span>
                    </span>
                    <p className="mt-2 text-xs text-slate-500">{step.metricValue}</p>
                  </div>
                </div>
                {i < steps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute top-1/2 -right-8 hidden h-px w-8 bg-[var(--border)] md:block"
                  />
                )}
              </li>
            );
          })}
        </ol>

        <div className="mt-10">
          <button
            type="button"
            data-open-quote="Technical architecture demo"
            data-quote-mode="demo"
            className="inline-flex items-center gap-2 rounded-lg bg-[var(--primary)] px-5 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]"
          >
            Book a technical architecture demo
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <Link
            href="/contact"
            className="ml-4 inline-flex items-center gap-1 text-sm font-medium text-[var(--primary)] hover:underline"
          >
            Or send us a message
          </Link>
        </div>
      </div>
    </section>
  );
}
