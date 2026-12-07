import Link from "next/link";

const faqs = [
  {
    q: "How does Cluster Cost allocate spend across shared clusters?",
    a: "Cluster Cost attributes every dollar of compute, storage, and network spend down to the namespace, workload, and label level, so shared-platform teams can see exactly which product lines drive cost without manual tagging projects.",
  },
  {
    q: "Does the platform require an agent in every cluster?",
    a: "A lightweight, read-only collector runs per cluster and streams usage metrics to the control plane. It installs in minutes via Helm, needs no cluster-wide privileged access, and never mutates workloads on its own.",
  },
  {
    q: "Can CadenceOps enforce rightsizing automatically?",
    a: "Yes. Recommendations can run in observe mode first, then graduate to guarded automation that applies request and limit changes within the policies your platform team defines, with rollback on anomaly signals.",
  },
  {
    q: "How does this fit an existing FinOps practice?",
    a: "Cluster Cost exports governed spend data to your existing FinOps tooling and cloud billing consoles, so finance and engineering work from one reconciled source of truth instead of competing spreadsheets.",
  },
];

const relatedLinks = [
  {
    title: "Cluster Cost",
    description: "How per-workload cost attribution cut spend for a multi-tenant platform team.",
    href: "/case-studies/cluster-cost",
  },
  {
    title: "Autoscaling",
    description: "Predictive scaling that kept latency flat while trimming node pools.",
    href: "/case-studies/autoscaling",
  },
  {
    title: "GPU Efficiency",
    description: "Scheduling and sharing strategies that raised GPU utilization.",
    href: "/case-studies/gpu-efficiency",
  },
  {
    title: "FinOps Guardrails",
    description: "Policy-driven spend controls that stopped budget surprises.",
    href: "/case-studies/finops-guardrails",
  },
];

export default function WlrTemplatesCaseStudiesFaqSplit() {
  return (
    <section
      id="faq-related"
      aria-labelledby="faq-related-heading"
      className="bg-white py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:gap-8 lg:grid-cols-12">
          {/* FAQ accordion — left column */}
          <div className="lg:col-span-7">
            <p className="text-sm font-medium uppercase tracking-widest text-slate-500">
              FAQ &amp; Related Links
            </p>
            <h2
              id="faq-related-heading"
              className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl"
            >
              Frequently asked questions
            </h2>
            <p className="mt-3 max-w-[65ch] text-base text-slate-600">
              How the platform behaves in production environments like the one in
              this case study.
            </p>

            <div className="mt-8 divide-y divide-slate-200 border-y border-slate-200">
              {faqs.map((faq) => (
                <details key={faq.q} className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-left text-base font-medium text-slate-900 transition-colors hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
                    <span className="text-balance">{faq.q}</span>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 20 20"
                      fill="none"
                      className="h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 group-open:rotate-180"
                    >
                      <path
                        d="M5 7.5 10 12.5 15 7.5"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </summary>
                  <div className="overflow-hidden pb-5 pr-8 text-base leading-relaxed text-slate-600">
                    {faq.a}
                  </div>
                </details>
              ))}
            </div>

            <Link
              href="/faq"
              className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              View all FAQs
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          {/* Related links rail — right column */}
          <aside className="lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 md:p-8">
              <h3 className="text-lg font-semibold tracking-tight text-slate-900">
                Related reading
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Case studies from teams running governed Kubernetes spend.
              </p>

              <ul className="mt-6 space-y-3">
                {relatedLinks.map((item) => (
                  <li key={item.href}>
                    <article className="relative overflow-hidden rounded-lg border border-slate-200 bg-white transition-colors hover:border-blue-600">
                      <Link
                        href={item.href}
                        className="flex min-h-[72px] flex-col justify-center gap-1 p-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                      >
                        <span className="line-clamp-2 text-balance text-sm font-semibold text-slate-900">
                          {item.title}
                        </span>
                        <span className="text-sm leading-snug text-slate-600">
                          {item.description}
                        </span>
                      </Link>
                    </article>
                  </li>
                ))}
              </ul>

              <Link
                href="/blog"
                className="mt-6 inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-md bg-[var(--color-primary)] px-5 py-2.5 text-sm font-semibold text-[var(--color-accent-contrast)] transition-colors hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                Read more on the blog
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
