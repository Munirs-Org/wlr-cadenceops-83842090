import Link from "next/link";

type SpecColumn = {
  title: string;
  items: string[];
};

const columns: SpecColumn[] = [
  {
    title: "Technical Specifications",
    items: [
      "AWS (EKS)",
      "Google Cloud (GKE)",
      "Microsoft Azure (AKS)",
      "On-premises Kubernetes",
      "Helm, kubectl, API",
    ],
  },
  {
    title: "Supported Providers",
    items: ["Resource", "CPU", "Memory", "Storage", "Network", "GPU"],
  },
  {
    title: "Integration Points",
    items: ["Datadog", "Prometheus", "Grafana", "PagerDuty", "Slack", "Splunk"],
  },
  {
    title: "Attribution Granularity",
    items: [
      "Cluster",
      "Namespace",
      "Deployment",
      "StatefulSet",
      "Label",
      "Pod, container",
    ],
  },
];

export default function FeaturesTechSpecMatrix() {
  return (
    <section
      id="technical-specifications"
      aria-labelledby="tech-spec-heading"
      className="wlr-bg-editorial-rules bg-surface-alt py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <p className="text-xs font-mono uppercase tracking-[0.2em] text-slate-500">
          Under the hood
        </p>
        <h2
          id="tech-spec-heading"
          className="mt-3 text-2xl font-semibold tracking-tight text-[#14161a] md:text-3xl"
        >
          Technical specifications
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-700">
          Providers, integration points, and attribution granularity supported
          by CadenceOps.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-4 md:gap-8">
          {columns.map((column) => (
            <div key={column.title} className="border-t border-border pt-6">
              <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-slate-500">
                {column.title}
              </h3>
              <ul className="mt-4 space-y-2">
                {column.items.map((item) => (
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

        <div className="mt-12 border-t border-border pt-8">
          <Link
            href="/faq"
            className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Read the FAQ
          </Link>
        </div>
      </div>
    </section>
  );
}
