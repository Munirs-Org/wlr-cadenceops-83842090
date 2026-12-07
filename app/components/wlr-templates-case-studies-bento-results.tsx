import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Gauge,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const stats = [
  {
    value: "38%",
    label: "Cluster spend reduction",
    detail: "Median monthly savings across the first 90 days on governed namespaces.",
  },
  {
    value: "4.2x",
    label: "Request-to-usage ratio fixed",
    detail: "Rightsizing collapsed over-provisioned CPU and memory requests fleet-wide.",
  },
  {
    value: "11 days",
    label: "From audit to governed spend",
    detail: "Time from the free cluster audit to enforced FinOps guardrails in production.",
  },
];

const capabilities = [
  {
    icon: BarChart3,
    title: "Cluster Cost",
    href: "/case-studies/cluster-cost",
    body: "Per-namespace, per-workload cost attribution rolled up from raw usage telemetry, so every dollar maps to a team, a service, or a single deployment.",
    points: ["Namespace-level cost attribution", "Showback and chargeback reports"],
    surface: "bg-white",
  },
  {
    icon: Gauge,
    title: "Autoscaling",
    href: "/case-studies/autoscaling",
    body: "Predictive horizontal and vertical autoscaling tuned to real traffic curves, keeping pods warm for demand spikes without paying for idle capacity.",
    points: ["Forecast-driven scale decisions", "Idle capacity reclaimed nightly"],
    surface: "bg-slate-50",
  },
  {
    icon: Sparkles,
    title: "GPU Efficiency",
    href: "/case-studies/gpu-efficiency",
    body: "GPU and spot instance orchestration that schedules accelerators against actual training and inference demand instead of static reservations.",
    points: ["Spot-first scheduling policies", "Accelerator utilization tracking"],
    surface: "bg-slate-50",
  },
  {
    icon: ShieldCheck,
    title: "FinOps Guardrails",
    href: "/case-studies/finops-guardrails",
    body: "Continuous spend governance with budgets, anomaly alerts, and policy checks that stop cost regressions before the next invoice lands.",
    points: ["Budget and anomaly alerting", "Policy-as-code spend checks"],
    surface: "bg-white",
  },
];

export default function WlrTemplatesCaseStudiesBentoResults() {
  return (
    <section
      id="results-bento"
      aria-labelledby="results-bento-heading"
      className="w-full bg-slate-100 py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-widest text-slate-500">
            Overview &amp; Key Highlights
          </p>
          <h2
            id="results-bento-heading"
            className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl"
          >
            Explore Cluster Cost
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-600 md:text-base">
            Outcome metrics from the engagement, mapped to the CadenceOps
            capabilities that produced them.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {stats.map((stat) => (
            <article
              key={stat.label}
              className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-slate-200 bg-white p-6 transition-colors hover:border-slate-300"
            >
              <p className="text-4xl font-semibold tabular-nums tracking-tight text-slate-900">
                {stat.value}
              </p>
              <h3 className="mt-3 text-base font-semibold text-slate-900">
                {stat.label}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {stat.detail}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {capabilities.map((cap) => (
            <article
              key={cap.title}
              className={`relative flex min-w-0 flex-col overflow-hidden rounded-xl border border-slate-200 p-6 transition-colors hover:border-slate-300 ${cap.surface}`}
            >
              <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                <cap.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="line-clamp-2 text-balance text-lg font-semibold text-slate-900">
                <Link
                  href={cap.href}
                  className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
                >
                  {cap.title}
                </Link>
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {cap.body}
              </p>
              <ul className="mt-4 space-y-2">
                {cap.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2 text-sm text-slate-600"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-700"
                      aria-hidden="true"
                    />
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-10">
          <button
            type="button"
            data-open-quote="Technical architecture demo"
            data-quote-mode="demo"
            className="relative z-10 inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-blue-700 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
          >
            Book a technical architecture demo
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
