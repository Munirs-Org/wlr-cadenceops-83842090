import Link from "next/link";
import { ChevronDown, ArrowRight } from "lucide-react";

const faqs = [
  {
    q: "How does CadenceOps allocate cluster spend to individual teams?",
    a: "The platform maps every pod, namespace, and node back to the team or product that owns it, then rolls usage-based cost up through a shared allocation model. Finance sees one governed bill, and each team sees its own share with no spreadsheet reconciliation.",
  },
  {
    q: "Will rightsizing recommendations disrupt running workloads?",
    a: "No. Recommendations are generated from observed utilization and applied only through your existing rollout process. You can preview the proposed requests and limits, stage changes per namespace, and roll back instantly if a workload behaves differently than predicted.",
  },
  {
    q: "Does autoscaling work with our existing HPA and cluster autoscaler setup?",
    a: "Yes. CadenceOps layers predictive scaling on top of the Kubernetes primitives you already run. It tunes HPA targets and node pool sizing from forecasted demand rather than reacting to thresholds, and it never bypasses your admission policies.",
  },
  {
    q: "How quickly can we see savings after deploying?",
    a: "Most teams see their first actionable rightsizing report within days of connecting a cluster. Sustained savings typically compound over the first two billing cycles as recommendations are applied and spot and GPU capacity is scheduled more efficiently.",
  },
];

const relatedLinks = [
  {
    title: "Cluster Cost",
    href: "/case-studies/cluster-cost",
    description: "How one platform team cut cluster spend without slowing delivery.",
  },
  {
    title: "Autoscaling",
    href: "/case-studies/autoscaling",
    description: "Predictive scaling that keeps latency flat during traffic spikes.",
  },
  {
    title: "GPU Efficiency",
    href: "/case-studies/gpu-efficiency",
    description: "Scheduling GPU fleets for higher utilization at lower cost.",
  },
  {
    title: "FinOps Guardrails",
    href: "/case-studies/finops-guardrails",
    description: "Policy-driven spend controls for multi-cluster environments.",
  },
];

const blogLinks = [
  { title: "How to Cut Kubernetes FinOps Waste", href: "/blog/how-to-cut-kubernetes-finops-waste" },
  { title: "Kubernetes FinOps Implementation Checklist", href: "/blog/kubernetes-finops-implementation-checklist" },
  { title: "5 Metrics for Cluster Cost", href: "/blog/5-metrics-for-cluster-cost" },
  { title: "How Cluster Cost Reduces Operational Spend", href: "/blog/how-cluster-cost-reduces-operational-spend" },
  { title: "Cluster Cost vs Manual Workflows", href: "/blog/cluster-cost-vs-manual-workflows" },
  { title: "7 Mistakes Teams Make in Kubernetes FinOps", href: "/blog/7-mistakes-teams-make-in-kubernetes-finops" },
  { title: "What Drives Kubernetes FinOps ROI", href: "/blog/what-drives-kubernetes-finops-roi" },
  { title: "How to Audit Autoscaling", href: "/blog/how-to-audit-autoscaling" },
  { title: "Architecture Patterns for Kubernetes FinOps", href: "/blog/architecture-patterns-for-kubernetes-finops" },
  { title: "Evaluating Kubernetes FinOps Tools", href: "/blog/evaluating-kubernetes-finops-tools" },
];

export default function WlrTemplatesCaseStudiesFaqSplit() {
  return (
    <section
      id="faq-related"
      aria-labelledby="faq-related-heading"
      className="w-full bg-[var(--surface-alt)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-widest text-slate-500">
            FAQ &amp; Related Links
          </p>
          <h2
            id="faq-related-heading"
            className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight text-slate-900"
          >
            Frequently asked questions
          </h2>
          <p className="mt-4 text-base text-slate-600">
            How the platform behaves in production environments like the one in this case study.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:mt-16 md:grid-cols-12 md:gap-8">
          {/* FAQ accordion, left column */}
          <div className="md:col-span-7">
            <div className="divide-y divide-[var(--border)] rounded-xl border border-[var(--border)] bg-white">
              {faqs.map((faq, i) => (
                <details key={faq.q} className="group" open={i === 0}>
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 text-left text-base font-medium text-slate-900 transition-colors hover:text-[var(--primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] md:px-6">
                    <span className="text-balance">{faq.q}</span>
                    <ChevronDown
                      aria-hidden="true"
                      className="h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 group-open:rotate-180"
                    />
                  </summary>
                  <div className="overflow-hidden px-5 pb-5 text-sm leading-relaxed text-slate-600 md:px-6">
                    {faq.a}
                  </div>
                </details>
              ))}
            </div>
            <Link
              href="/faq"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--primary)] transition-colors hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
            >
              View all FAQs
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>

          {/* Related links rail, right column */}
          <aside className="md:col-span-5" aria-label="Related links">
            <div className="rounded-xl border border-[var(--border)] bg-white p-6">
              <h3 className="text-lg font-semibold tracking-tight text-slate-900">
                Related case studies
              </h3>
              <div className="mt-4 divide-y divide-[var(--border)]">
                {relatedLinks.map((item) => (
                  <article key={item.href} className="relative">
                    <Link
                      href={item.href}
                      className="flex min-h-[72px] flex-col justify-center gap-1 py-4 pr-8 transition-colors after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
                    >
                      <span className="line-clamp-2 text-balance text-sm font-semibold text-slate-900 group-hover:text-[var(--primary)]">
                        {item.title}
                      </span>
                      <span className="text-sm text-slate-600">{item.description}</span>
                    </Link>
                    <ArrowRight
                      aria-hidden="true"
                      className="pointer-events-none absolute right-0 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                    />
                  </article>
                ))}
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-[var(--border)] bg-white p-6">
              <h3 className="text-lg font-semibold tracking-tight text-slate-900">
                From the blog
              </h3>
              <ul className="mt-4 space-y-3">
                {blogLinks.map((post) => (
                  <li key={post.href}>
                    <Link
                      href={post.href}
                      className="inline-flex min-h-[32px] items-center gap-1.5 text-sm text-slate-600 transition-colors hover:text-[var(--primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
                    >
                      {post.title}
                      <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href="/blog"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[var(--primary)] px-5 py-2.5 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2"
              >
                Read more on the blog
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
