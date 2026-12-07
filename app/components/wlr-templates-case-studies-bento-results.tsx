import Link from "next/link";
import {
  BarChart3,
  Gauge,
  ShieldCheck,
  Sparkles,
  ArrowRight,
} from "lucide-react";

const stats = [
  {
    value: "38%",
    label: "Cluster spend reduction",
    detail: "Median monthly savings across the first 90 days after rollout.",
  },
  {
    value: "12x",
    label: "Faster cost attribution",
    detail: "Namespace-level spend reports generated in minutes, not sprints.",
  },
  {
    value: "0",
    label: "Manual spreadsheet cycles",
    detail: "Continuous governance replaced the weekly cost review ritual.",
  },
];

const capabilities = [
  {
    icon: BarChart3,
    title: "Cluster Cost",
    href: "/case-studies/cluster-cost",
    body: "Per-namespace, per-workload cost attribution across every cluster, with idle capacity surfaced automatically.",
    alt: false,
  },
  {
    icon: Gauge,
    title: "Autoscaling",
    href: "/case-studies/autoscaling",
    body: "Predictive scaling policies that match node and pod capacity to real demand without overprovisioning.",
    alt: true,
  },
  {
    icon: Sparkles,
    title: "GPU Efficiency",
    href: "/case-studies/gpu-efficiency",
    body: "GPU and spot fleet orchestration that keeps expensive accelerators saturated and batch jobs on cheap capacity.",
    alt: true,
  },
  {
    icon: ShieldCheck,
    title: "FinOps Guardrails",
    href: "/case-studies/finops-guardrails",
    body: "Budget alerts, spend policies, and anomaly detection that stop cost surprises before they reach the invoice.",
    alt: false,
  },
];

export default function WlrTemplatesCaseStudiesBentoResults() {
  return (
    <section
      id="results-bento"
      aria-labelledby="results-bento-heading"
      className="w-full bg-[#f1f5f9] py-20 md:py-28"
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

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col rounded-xl border border-[#cbd5e1] bg-white p-6 overflow-hidden"
            >
              <p className="text-4xl font-semibold tracking-tight text-[#1d4ed8] tabular-nums">
                {stat.value}
              </p>
              <h3 className="mt-3 text-base font-semibold text-slate-900">
                {stat.label}
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {stat.detail}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          {capabilities.map((cap) => (
            <article
              key={cap.title}
              className="relative overflow-hidden rounded-xl border border-[#cbd5e1] bg-white p-6 transition-colors hover:border-slate-300 focus-within:border-slate-300"
            >
              <span className="mb-1.5 inline-flex max-w-full items-center rounded-md bg-[#f1f5f9] px-2.5 py-1 text-xs font-medium text-slate-600 truncate">
                Capability
              </span>
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#1d4ed8]/10 text-[#1d4ed8]">
                  <cap.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-lg font-semibold text-slate-900 line-clamp-2 text-balance">
                    {cap.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {cap.body}
                  </p>
                </div>
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-2">
                <Link
                  href={cap.href}
                  className="relative z-10 inline-flex items-center gap-1.5 rounded-lg border border-[#cbd5e1] bg-white px-4 py-2 text-sm font-medium text-slate-900 transition-colors hover:border-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2"
                >
                  View details
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  data-open-quote={cap.title}
                  data-quote-mode="quote"
                  className="relative z-10 inline-flex whitespace-nowrap shrink-0 items-center rounded-lg bg-[#1d4ed8] px-4 py-2 text-sm font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[#1e40af] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2"
                >
                  Get a quote
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10">
          <button
            type="button"
            data-open-quote="Technical architecture demo"
            data-quote-mode="demo"
            className="inline-flex whitespace-nowrap items-center gap-2 rounded-lg bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-[#1e40af] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2"
          >
            Book a technical architecture demo
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
