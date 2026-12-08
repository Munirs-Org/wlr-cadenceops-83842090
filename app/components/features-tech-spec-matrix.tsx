import Link from "next/link";

const columns: { heading: string; items: string[] }[] = [
  {
    heading: "Technical specifications",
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
    heading: "Supported providers",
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
    heading: "Integration points",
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
    heading: "Attribution granularity",
    items: ["Resource", "CPU", "Memory", "Storage", "Network", "GPU"],
  },
];

export default function FeaturesTechSpecMatrix() {
  return (
    <section
      id="tech-spec-matrix"
      aria-labelledby="tech-spec-matrix-heading"
      className="bg-white py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <p className="text-xs font-mono uppercase tracking-[0.2em] text-slate-500">
          Under the hood
        </p>
        <h2
          id="tech-spec-matrix-heading"
          className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl"
        >
          Technical specifications
        </h2>
        <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-slate-600">
          Providers, integration points, and attribution granularity supported
          by CadenceOps.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {columns.map((col) => (
            <div key={col.heading} className="min-w-0 border-t border-[#e2e8f0] pt-6">
              <h3 className="text-sm font-semibold uppercase tracking-[0.08em] text-slate-500">
                {col.heading}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {col.items.map((item) => (
                  <li key={item} className="text-sm text-slate-700">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-3 border-t border-[#e2e8f0] pt-8">
          <span className="inline-flex items-center rounded-full border border-[#cbd5e1] bg-[#f1f5f9] px-3 py-1.5 text-xs font-medium text-slate-700">
            Multi-cloud ready
          </span>
          <span className="inline-flex items-center rounded-full border border-[#cbd5e1] bg-[#f1f5f9] px-3 py-1.5 text-xs font-medium text-slate-700">
            Read-only agent
          </span>
          <Link
            href="/faq"
            className="ml-auto inline-flex items-center justify-center whitespace-nowrap rounded-[8px] bg-[#1d4ed8] px-5 py-2.5 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d4ed8]"
          >
            Read the FAQ
          </Link>
        </div>
      </div>
    </section>
  );
}
