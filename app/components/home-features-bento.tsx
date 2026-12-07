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
};

const standardFeatures: Feature[] = [
  {
    title: "Automated rightsizing",
    description:
      "CPU and memory recommendations generated from live utilization, not stale requests.",
    href: "/case-studies/cluster-cost",
    icon: Gauge,
  },
  {
    title: "Predictive autoscaling",
    description:
      "Workload autoscaling tuned to real demand so clusters stay lean through traffic swings.",
    href: "/case-studies/autoscaling",
    icon: TrendingUp,
  },
  {
    title: "GPU and spot orchestration",
    description:
      "Schedule GPU and spot fleets with confidence, balancing performance against unit cost.",
    href: "/case-studies/gpu-efficiency",
    icon: Cpu,
  },
  {
    title: "FinOps governance",
    description:
      "Policy guardrails that keep every team's spend inside budget without slowing delivery.",
    href: "/case-studies/finops-guardrails",
    icon: ShieldCheck,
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
            className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl"
          >
            Five capabilities, one control plane
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-600 md:text-base">
            Explore Kubernetes FinOps across cost visibility, rightsizing,
            autoscaling, GPU and spot orchestration, and spend governance.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 md:grid-rows-2">
          {/* Tall feature card spanning two rows */}
          <article className="relative overflow-hidden rounded-xl border border-[var(--border)] bg-white md:row-span-2">
            <Link
              href="/features"
              className="absolute inset-0 z-0 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
              aria-label="Explore the CadenceOps platform"
            >
              <span className="sr-only">Explore the CadenceOps platform</span>
            </Link>
            <div className="relative z-10 flex h-full min-h-[280px] flex-col p-6 md:p-8">
              <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-[var(--primary)]">
                <BarChart3 className="h-5 w-5" aria-hidden />
              </span>
              <h3 className="text-xl font-semibold tracking-tight text-slate-900">
                Cost visibility
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Allocation by namespace, workload, and label gives every team a
                precise view of what its clusters actually cost. Roll-ups,
                shared-cost splits, and per-environment breakdowns update
                continuously, so finance and engineering finally read from the
                same numbers.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-slate-600">
                <li className="flex items-start gap-2">
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--primary)]"
                    aria-hidden
                  />
                  Namespace, workload, and label allocation
                </li>
                <li className="flex items-start gap-2">
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--primary)]"
                    aria-hidden
                  />
                  Shared-cost splits across teams
                </li>
                <li className="flex items-start gap-2">
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--primary)]"
                    aria-hidden
                  />
                  Continuous per-environment roll-ups
                </li>
              </ul>
              <div className="mt-auto pt-8">
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--primary)]">
                  See the platform
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </span>
              </div>
            </div>
          </article>

          {/* 2x2 field of standard cards */}
          {standardFeatures.map((feature) => {
            const Icon = feature.icon;
            return (
              <article
                key={feature.title}
                className="relative overflow-hidden rounded-xl border border-[var(--border)] bg-white transition-colors hover:border-slate-300"
              >
                <Link
                  href={feature.href}
                  className="absolute inset-0 z-0 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
                >
                  <span className="sr-only">{feature.title}</span>
                </Link>
                <div className="relative z-10 flex h-full flex-col p-6">
                  <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-[var(--primary)]">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <h3 className="line-clamp-2 text-balance text-base font-semibold tracking-tight text-slate-900">
                    {feature.title}
                  </h3>
                  <p className="mt-2 min-w-0 text-sm leading-relaxed text-slate-600">
                    {feature.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-10">
          <Link
            href="/features"
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[var(--primary)] px-5 py-2.5 text-sm font-medium text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2"
          >
            See the platform
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
