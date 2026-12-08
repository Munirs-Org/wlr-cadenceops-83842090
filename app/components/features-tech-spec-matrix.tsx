import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const columns: { title: string; items: string[] }[] = [
  {
    title: "Technical Specifications",
    items: [
      "AWS (EKS)",
      "Google Cloud (GKE)",
      "Microsoft Azure (AKS)",
      "On-premises Kubernetes",
      "Helm",
      "kubectl",
      "API",
    ],
  },
  {
    title: "Supported Providers",
    items: [
      "Cluster",
      "Namespace",
      "Deployment",
      "StatefulSet",
      "Label",
      "Pod",
      "Container",
    ],
  },
  {
    title: "Integration Points",
    items: [
      "Datadog",
      "Prometheus",
      "Grafana",
      "PagerDuty",
      "Slack",
      "Splunk",
    ],
  },
  {
    title: "Attribution Granularity",
    items: ["Resource", "CPU", "Memory", "Storage", "Network", "GPU"],
  },
];

export default function FeaturesTechSpecMatrix() {
  return (
    <section
      id="technical-specifications"
      aria-labelledby="tech-spec-heading"
      className="wlr-bg-editorial-rules bg-[var(--surface-alt)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <p className="text-xs font-mono uppercase tracking-[0.2em] text-slate-500">
          Under the hood
        </p>
        <h2
          id="tech-spec-heading"
          className="mt-3 text-3xl font-semibold tracking-tight text-[var(--foreground)] md:text-4xl"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Technical specifications
        </h2>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-700 md:text-base">
          Providers, integration points, and attribution granularity supported
          by CadenceOps.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-4 md:gap-8">
          {columns.map((col) => (
            <div
              key={col.title}
              className="border-t border-[var(--border)] pt-6"
            >
              <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-slate-500">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {col.items.map((item) => (
                  <li
                    key={item}
                    className="text-sm leading-relaxed text-slate-700"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-3">
          <Badge variant="secondary" className="whitespace-nowrap">
            Multi-cloud ready
          </Badge>
          <Badge variant="outline" className="whitespace-nowrap">
            Read-only agent
          </Badge>
          <Link
            href="/faq"
            className="relative z-10 ml-auto inline-flex items-center gap-2 whitespace-nowrap rounded-md bg-[var(--primary)] px-5 py-2.5 text-sm font-medium text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]"
          >
            Read the FAQ
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
