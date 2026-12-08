import Link from "next/link";
import {
  BarChart3,
  Gauge,
  TrendingUp,
  Cpu,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";

const capabilities = [
  {
    title: "Cost visibility",
    description:
      "Allocation by namespace, workload, and label. Every cluster, every dollar, accounted for in one live view.",
    icon: BarChart3,
    tall: true,
    points: [
      "Namespace and label-level allocation",
      "Live utilization against committed spend",
      "Shared-cost attribution across teams",
    ],
  },
  {
    title: "Rightsizing",
    description:
      "CPU and memory recommendations generated from live utilization, not stale requests.",
    icon: Gauge,
  },
  {
    title: "Autoscaling",
    description:
      "Workload autoscaling tuned to real demand, so capacity follows traffic instead of guesses.",
    icon: TrendingUp,
  },
  {
    title: "GPU & spot orchestration",
    description:
      "Schedule GPU and spot fleets with interruption-aware policies that protect availability.",
    icon: Cpu,
  },
  {
    title: "FinOps governance",
    description:
      "Budgets, policies, and alerts that keep cloud spend governed as your fleet grows.",
    icon: ShieldCheck,
  },
];

export default function HomeFeaturesBento() {
  return (
    <section
      id="capabilities-bento"
      aria-labelledby="capabilities-bento-heading"
      className="w-full bg-surface py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
            Platform
          </p>
          <h2
            id="capabilities-bento-heading"
            className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight text-slate-900"
          >
            Five capabilities, one control plane
          </h2>
          <p className="mt-4 text-sm text-slate-600">
            Explore Kubernetes FinOps across cost visibility, rightsizing,
            autoscaling, GPU and spot orchestration, and spend governance.
          </p>
          <Link
            href="/features"
            className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#1d4ed8] hover:text-[#1e40af] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2 rounded-md"
          >
            See the platform
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 md:grid-rows-2">
          {capabilities.map((cap) => {
            const Icon = cap.icon;
            return (
              <Card
                key={cap.title}
                className={`group relative overflow-hidden rounded-xl border border-[#e2e8f0] bg-white transition-colors hover:border-slate-300 focus-within:border-slate-300 ${
                  cap.tall ? "md:row-span-2" : ""
                }`}
              >
                <Link
                  href="/features"
                  className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2"
                  aria-label={`Learn more about ${cap.title}`}
                >
                  <span className="sr-only">Learn more about {cap.title}</span>
                </Link>
                <CardHeader className="relative z-10 min-w-0 p-6 pb-0">
                  <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#f1f5f9] text-[#1d4ed8]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <CardTitle className="line-clamp-2 text-balance text-lg font-semibold tracking-tight text-slate-900">
                    {cap.title}
                  </CardTitle>
                  <CardDescription className="mt-2 text-sm text-slate-600">
                    {cap.description}
                  </CardDescription>
                </CardHeader>
                {cap.points ? (
                  <CardContent className="relative z-10 min-w-0 p-6 pt-4">
                    <ul className="space-y-3">
                      {cap.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2 text-sm text-slate-600"
                        >
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1d4ed8]"
                            aria-hidden="true"
                          />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                ) : null}
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
