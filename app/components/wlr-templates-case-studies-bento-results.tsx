import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Gauge,
  ShieldCheck,
  TrendingDown,
} from "lucide-react";

const stats = [
  {
    value: "38%",
    label: "Average cluster spend reduction",
    detail: "Across the first 90 days of rightsizing",
  },
  {
    value: "12x",
    label: "Faster cost allocation",
    detail: "Namespace-level reporting in minutes, not sprints",
  },
  {
    value: "94%",
    label: "Idle capacity reclaimed",
    detail: "Overprovisioned workloads detected automatically",
  },
];

const capabilities = [
  {
    icon: BarChart3,
    title: "Cluster Cost",
    href: "/case-studies/cluster-cost",
    body: "Per-namespace, per-workload cost attribution across every cluster, with showback and chargeback views finance can trust.",
    dark: true,
  },
  {
    icon: Gauge,
    title: "Autoscaling",
    href: "/case-studies/autoscaling",
    body: "Predictive scaling policies that match capacity to real demand instead of static requests and limits.",
    dark: false,
  },
  {
    icon: TrendingDown,
    title: "GPU Efficiency",
    href: "/case-studies/gpu-efficiency",
    body: "Scheduling and bin-packing for GPU and spot fleets that keeps utilization high without starving training jobs.",
    dark: false,
  },
  {
    icon: ShieldCheck,
    title: "FinOps Guardrails",
    href: "/case-studies/finops-guardrails",
    body: "Budget alerts, policy checks, and anomaly detection that stop spend drift before it reaches the invoice.",
    dark: true,
  },
];

export default function WlrTemplatesCaseStudiesBentoResults() {
  return (
    <section
      id="results-bento"
      aria-labelledby="results-bento-heading"
      className="w-full bg-surface py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-widest text-slate-500">
            Overview &amp; Key Highlights
          </p>
          <h2
            id="results-bento-heading"
            className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight text-slate-900"
          >
            Explore Cluster Cost
          </h2>
          <p className="mt-4 text-sm md:text-base text-slate-600 leading-relaxed">
            Outcome metrics from the engagement, mapped to the CadenceOps
            capabilities that produced them.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col overflow-hidden rounded-xl border border-border bg-white p-6 transition-colors hover:border-slate-300"
            >
              <span className="mb-1.5 inline-flex max-w-full truncate rounded-full border border-border bg-surface px-2.5 py-0.5 text-xs font-medium text-slate-600">
                Outcome
              </span>
              <p className="mt-2 text-4xl font-semibold tracking-tight text-slate-900 tabular-nums">
                {stat.value}
              </p>
              <h3 className="mt-2 text-base font-semibold text-slate-900 line-clamp-2 text-balance">
                {stat.label}
              </h3>
              <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                {stat.detail}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {capabilities.map((cap) => (
            <article
              key={cap.title}
              className={`relative overflow-hidden rounded-xl border p-6 transition-colors hover:border-slate-300 ${
                cap.dark
                  ? "border-[#111315] bg-[#111315] text-white"
                  : "border-border bg-white text-slate-900"
              }`}
            >
              <Link
                href={cap.href}
                className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] rounded-xl"
                aria-label={`Read the ${cap.title} case study`}
              >
                <span className="sr-only">{cap.title}</span>
              </Link>
              <div className="relative z-10 min-w-0">
                <span
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-lg ${
                    cap.dark
                      ? "bg-white/10 text-white"
                      : "bg-surface text-[var(--primary)]"
                  }`}
                >
                  <cap.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3
                  className={`mt-4 text-lg font-semibold line-clamp-2 text-balance ${
                    cap.dark ? "text-white" : "text-slate-900"
                  }`}
                >
                  {cap.title}
                </h3>
                <p
                  className={`mt-2 text-sm leading-relaxed ${
                    cap.dark ? "text-neutral-300" : "text-slate-600"
                  }`}
                >
                  {cap.body}
                </p>
                <span
                  className={`mt-4 inline-flex items-center gap-1.5 text-sm font-medium ${
                    cap.dark ? "text-white" : "text-[var(--primary)]"
                  }`}
                >
                  Read the case study
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10">
          <button
            type="button"
            data-open-quote="Cluster Cost architecture demo"
            data-quote-mode="demo"
            className="relative z-10 inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2"
          >
            Book a technical architecture demo
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
