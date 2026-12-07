const columns = [
  {
    title: "Technical specifications",
    groups: [
      ["Cloud Service Providers"],
      ["On-premises Kubernetes"],
    ],
  },
  {
    title: "Supported providers",
    groups: [
      ["AWS (EKS)", "Google Cloud (GKE)", "Microsoft Azure (AKS)"],
      ["API", "Helm", "kubectl"],
    ],
  },
  {
    title: "Integration points",
    groups: [
      [
        "Cluster",
        "Namespace",
        "Deployment",
        "StatefulSet",
        "Label",
        "Pod",
        "Container",
      ],
    ],
  },
  {
    title: "Attribution granularity",
    groups: [
      ["Resource", "CPU", "Memory", "Storage", "Network", "GPU"],
      ["Datadog", "Prometheus", "Grafana", "PagerDuty", "Slack", "Splunk"],
    ],
  },
];

export default function FeaturesTechSpecMatrix() {
  return (
    <section
      id="features-tech-spec-matrix"
      aria-labelledby="features-tech-spec-matrix-heading"
      className="bg-[#f8fafc] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-slate-500">
            Under the hood
          </p>
          <h2
            id="features-tech-spec-matrix-heading"
            className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl"
          >
            Technical specifications
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Providers, integration points, and attribution granularity
            supported by CadenceOps.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {columns.map((col) => (
            <div key={col.title} className="min-w-0 border-t border-[#e2e8f0] pt-6">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-900">
                {col.title}
              </h3>
              <div className="mt-4 space-y-6">
                {col.groups.map((group, gi) => (
                  <ul key={gi} className="space-y-2">
                    {group.map((item) => (
                      <li
                        key={item}
                        className="text-sm leading-relaxed text-slate-600"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12">
          <a
            href="/faq"
            className="inline-flex items-center justify-center whitespace-nowrap rounded-lg bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-[#1a45c2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2"
          >
            Read the FAQ
          </a>
        </div>
      </div>
    </section>
  );
}
