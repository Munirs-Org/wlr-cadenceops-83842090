import Link from "next/link";
import { ArrowRight, BarChart3, Gauge, Server, ShieldCheck } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const stats = [
  {
    badge: "Cluster Cost",
    value: "38%",
    label: "Reduction in monthly Kubernetes spend",
  },
  {
    badge: "Autoscaling",
    value: "62%",
    label: "Of workloads moved to right-sized requests",
  },
  {
    badge: "GPU Efficiency",
    value: "4.1x",
    label: "Improvement in GPU utilization per node",
  },
];

const capabilities = [
  {
    icon: BarChart3,
    badge: "Cluster Cost",
    title: "Every cluster, every dollar, accounted for",
    body: "Namespace-level cost allocation surfaced idle capacity and orphaned volumes across the fleet within the first week.",
    href: "/case-studies/cluster-cost",
    surface: "bg-white",
  },
  {
    icon: Gauge,
    badge: "Autoscaling",
    title: "Requests tuned to real demand",
    body: "Predictive autoscaling replaced static request blocks, cutting over-provisioning without a single latency regression.",
    href: "/case-studies/autoscaling",
    surface: "bg-slate-50",
  },
  {
    icon: Server,
    badge: "GPU Efficiency",
    title: "GPU fleets scheduled for throughput",
    body: "Spot and GPU orchestration packed training jobs onto fewer nodes, lifting utilization from 24% to sustained high load.",
    href: "/case-studies/gpu-efficiency",
    surface: "bg-slate-50",
  },
  {
    icon: ShieldCheck,
    badge: "FinOps Guardrails",
    title: "Spend governance that holds",
    body: "Policy guardrails now flag anomalous spend before the invoice lands, keeping the savings locked in quarter over quarter.",
    href: "/case-studies/finops-guardrails",
    surface: "bg-white",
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

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {stats.map((stat) => (
            <Card
              key={stat.badge}
              className="overflow-hidden rounded-xl border border-slate-200 bg-white transition-colors hover:border-slate-300"
            >
              <CardContent className="flex min-w-0 flex-col gap-2 p-6">
                <Badge
                  variant="secondary"
                  className="mb-1.5 inline-flex max-w-full truncate self-start"
                >
                  {stat.badge}
                </Badge>
                <p className="text-4xl font-semibold tabular-nums tracking-tight text-slate-900">
                  {stat.value}
                </p>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {stat.label}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {capabilities.map((cap) => (
            <Card
              key={cap.badge}
              className={`group relative overflow-hidden rounded-xl border border-slate-200 transition-colors hover:border-slate-300 ${cap.surface}`}
            >
              <CardContent className="flex min-w-0 flex-col gap-3 p-6 md:p-8">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <cap.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <Badge
                  variant="outline"
                  className="mb-1.5 inline-flex max-w-full truncate self-start"
                >
                  {cap.badge}
                </Badge>
                <h3 className="line-clamp-2 text-balance text-xl font-semibold tracking-tight text-slate-900">
                  <Link
                    href={cap.href}
                    className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
                  >
                    <span className="absolute inset-0" aria-hidden="true" />
                    {cap.title}
                  </Link>
                </h3>
                <p className="text-sm md:text-base text-slate-600 leading-relaxed">
                  {cap.body}
                </p>
                <span className="relative z-10 mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                  Read the case study
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-10">
          <button
            type="button"
            data-open-quote="Cluster Cost architecture demo"
            data-quote-mode="demo"
            className="inline-flex items-center justify-center whitespace-nowrap rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            Book a technical architecture demo
          </button>
        </div>
      </div>
    </section>
  );
}
