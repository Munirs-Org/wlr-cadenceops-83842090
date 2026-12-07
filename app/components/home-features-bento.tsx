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
  description: string;
  href: string;
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
  points: string[];
};

const tallFeature: Feature = {
  title: "Cost visibility",
  description:
    "Allocation by namespace, workload, and label so every cluster, every dollar, is accounted for.",
  href: "/case-studies/cluster-cost",
  icon: BarChart3,
  points: [
    "Namespace and label-level allocation",
    "Live utilization-based reporting",
    "Shared cost split across teams",
  ],
};

const features: Feature[] = [
  {
    title: "Rightsizing",
    description:
      "CPU and memory recommendations generated from live utilization, not stale estimates.",
    href: "/case-studies/autoscaling",
    icon: Gauge,
    points: [],
  },
  {
    title: "Autoscaling",
    description:
      "Workload autoscaling tuned to real demand across every environment.",
    href: "/case-studies/autoscaling",
    icon: TrendingUp,
    points: [],
  },
  {
    title: "GPU & spot orchestration",
    description:
      "Schedule GPU and spot fleets with efficiency guardrails built in.",
    href: "/case-studies/gpu-efficiency",
    icon: Cpu,
    points: [],
  },
  {
    title: "FinOps governance",
    description:
      "Spend policies that keep cloud budgets aligned with engineering reality.",
    href: "/case-studies/finops-guardrails",
    icon: ShieldCheck,
    points: [],
  },
];

export default function HomeFeaturesBento() {
  return (
    <section
      id="capabilities-bento"
      aria-labelledby="capabilities-bento-heading"
      className="w-full bg-[var(--surface)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
            Platform
          </p>
          <h2
            id="capabilities-bento-heading"
            className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight text-slate-900 text-balance"
          >
            Five capabilities, one control plane
          </h2>
          <p className="mt-4 text-sm text-slate-600 max-w-[65ch]">
            Explore Kubernetes Finops across cost visibility, rightsizing,
            autoscaling, GPU and spot orchestration, and spend governance.
          </p>
          <Link
            href="/features"
            className="mt-6 inline-flex items-center gap-2 whitespace-nowrap rounded-md bg-[var(--primary)] px-5 py-2.5 text-sm font-medium text-[var(--primary-foreground)] transition-colors hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2"
          >
            See the platform
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 md:grid-rows-2">
          {/* Tall feature card spanning two rows */}
          <article className="relative overflow-hidden rounded-xl border border-[var(--border)] bg-white md:row-span-2">
            <Link
              href={tallFeature.href}
              className="absolute inset-0 z-0 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
              aria-label={`Learn more about ${tallFeature.title}`}
            >
              <span className="sr-only">{tallFeature.title}</span>
            </Link>
            <div className="relative z-10 flex h-full flex-col p-6 md:p-8">
              <span className="mb-1.5 inline-flex max-w-full items-center">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-[var(--primary)]">
                  <tallFeature.icon className="h-5 w-5" aria-hidden />
                </span>
              </span>
              <h3 className="line-clamp-2 text-balance text-xl font-semibold tracking-tight text-slate-900">
                {tallFeature.title}
              </h3>
              <p className="mt-3 min-w-0 text-sm text-slate-600">
                {tallFeature.description}
              </p>
              <ul className="mt-6 space-y-3">
                {tallFeature.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm text-slate-600"
                  >
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--primary)]"
                      aria-hidden
                    />
                    <span className="min-w-0">{point}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-8">
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--primary)]">
                  Learn more
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </span>
              </div>
            </div>
          </article>

          {/* 2x2 field of standard cards */}
          {features.map((feature) => (
            <article
              key={feature.title}
              className="relative overflow-hidden rounded-xl border border-[var(--border)] bg-white transition-colors hover:border-slate-300"
            >
              <Link
                href={feature.href}
                className="absolute inset-0 z-0 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
                aria-label={`Learn more about ${feature.title}`}
              >
                <span className="sr-only">{feature.title}</span>
              </Link>
              <div className="relative z-10 flex h-full flex-col p-6">
                <span className="mb-1.5 inline-flex max-w-full items-center">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-[var(--primary)]">
                    <feature.icon className="h-5 w-5" aria-hidden />
                  </span>
                </span>
                <h3 className="line-clamp-2 text-balance text-lg font-semibold tracking-tight text-slate-900">
                  {feature.title}
                </h3>
                <p className="mt-2 min-w-0 text-sm text-slate-600">
                  {feature.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
