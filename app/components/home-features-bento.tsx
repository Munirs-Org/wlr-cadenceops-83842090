import Link from "next/link";
import {
  BarChart3,
  Gauge,
  TrendingUp,
  Cpu,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

type Feature = {
  title: string;
  body: string;
  href: string;
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
};

const tallFeature: Feature = {
  title: "Cost visibility",
  body: "Allocation by namespace, workload, and label. Every cluster, every dollar, accounted for with live per-tenant spend breakdowns and idle-capacity detection across your whole fleet.",
  href: "/case-studies/cluster-cost",
  icon: BarChart3,
};

const features: Feature[] = [
  {
    title: "Rightsizing",
    body: "CPU and memory recommendations generated from live utilization, not stale requests.",
    href: "/case-studies/gpu-efficiency",
    icon: Gauge,
  },
  {
    title: "Autoscaling",
    body: "Workload autoscaling tuned to real demand patterns across environments.",
    href: "/case-studies/autoscaling",
    icon: TrendingUp,
  },
  {
    title: "GPU and spot orchestration",
    body: "Schedule GPU and spot fleets with interruption-aware placement policies.",
    href: "/case-studies/gpu-efficiency",
    icon: Cpu,
  },
  {
    title: "FinOps governance",
    body: "Spend policies, budgets, and guardrails enforced continuously in-cluster.",
    href: "/case-studies/finops-guardrails",
    icon: ShieldCheck,
  },
];

function CardShell({
  feature,
  className = "",
}: {
  feature: Feature;
  className?: string;
}) {
  const Icon = feature.icon;
  return (
    <article
      className={`group relative overflow-hidden rounded-xl border border-slate-200 bg-white p-6 transition-colors hover:border-slate-300 focus-within:ring-2 focus-within:ring-blue-600 ${className}`}
    >
      <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
        <Icon className="h-5 w-5" aria-hidden />
      </div>
      <h3 className="line-clamp-2 text-balance text-lg font-semibold text-slate-900">
        {feature.title}
      </h3>
      <p className="mt-2 min-w-0 text-sm text-slate-600">{feature.body}</p>
      <span className="relative z-10 mt-4 inline-flex items-center gap-1 text-sm font-medium text-blue-700">
        Learn more
        <ArrowRight
          className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
          aria-hidden
        />
      </span>
      <Link
        href={feature.href}
        className="after:absolute after:inset-0 after:content-['']"
        aria-label={feature.title}
      >
        <span className="sr-only">{feature.title}</span>
      </Link>
    </article>
  );
}

export default function HomeFeaturesBento() {
  return (
    <section
      id="capabilities-bento"
      aria-labelledby="capabilities-bento-heading"
      className="w-full bg-slate-50 py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
            Platform
          </p>
          <h2
            id="capabilities-bento-heading"
            className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl"
          >
            Five capabilities, one control plane
          </h2>
          <p className="mt-4 text-sm text-slate-600 md:text-base">
            Explore Kubernetes FinOps across cost visibility, rightsizing,
            autoscaling, GPU and spot orchestration, and spend governance.
          </p>
          <Link
            href="/features"
            className="relative z-10 mt-6 inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-medium text-[#14161a] transition-colors hover:bg-blue-800 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            See the platform
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 md:grid-rows-2">
          <CardShell
            feature={tallFeature}
            className="md:row-span-2 flex flex-col"
          />
          {features.map((feature) => (
            <CardShell key={feature.title} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  );
}
