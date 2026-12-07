import Link from "next/link";
import { ChevronDown, ArrowRight } from "lucide-react";

const faqs = [
  {
    q: "How does CadenceOps allocate cluster costs to teams?",
    a: "The platform maps every pod, namespace, and label to a cost owner, then reconciles node spend, storage, and network egress into a single per-team ledger. Allocation runs continuously, so reports stay current without manual spreadsheet work.",
  },
  {
    q: "Does rightsizing require changes to our manifests?",
    a: "No. CadenceOps reads live utilization from your clusters and issues recommendations with ready-to-apply request and limit values. You can apply changes through your existing GitOps pipeline or let the platform apply them under your guardrails.",
  },
  {
    q: "How does autoscaling avoid sacrificing reliability?",
    a: "Scaling policies are built from observed workload patterns with safety buffers and rollback windows. Every scaling action is logged, and you can pin critical workloads to always-on capacity so latency-sensitive services are never scaled down.",
  },
  {
    q: "What does a free cluster audit cover?",
    a: "The audit reviews utilization, idle capacity, over-provisioned requests, and spot coverage across your clusters, then delivers a prioritized savings report with estimated monthly impact. It runs read-only and requires no agents.",
  },
];

const relatedLinks = [
  {
    title: "How to Cut Kubernetes FinOps Waste",
    href: "/blog/how-to-cut-kubernetes-finops-waste",
    description: "A practical walkthrough of the five biggest waste sources in production clusters.",
  },
  {
    title: "5 Metrics for Cluster Cost",
    href: "/blog/5-metrics-for-cluster-cost",
    description: "The unit-economics metrics platform teams should track every sprint.",
  },
  {
    title: "How to Audit Autoscaling",
    href: "/blog/how-to-audit-autoscaling",
    description: "A step-by-step audit method for HPA and cluster-autoscaler behavior.",
  },
  {
    title: "Evaluating Kubernetes FinOps Tools",
    href: "/blog/evaluating-kubernetes-finops-tools",
    description: "A buyer's checklist for comparing cost visibility and rightsizing platforms.",
  },
];

export default function WlrTemplatesCaseStudiesFaqSplit() {
  return (
    <section
      id="faq-related"
      aria-labelledby="faq-related-heading"
      className="w-full bg-[#ffffff] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
          {/* FAQ accordion */}
          <div className="md:col-span-7">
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
              How the platform behaves in production environments like the one in this case study.
            </p>

            <div className="mt-8 divide-y divide-[#e2e8f0] border-y border-[#e2e8f0]">
              {faqs.map((faq) => (
                <details key={faq.q} className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-left text-base font-medium text-slate-900 transition-colors hover:text-[#1d4ed8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2">
                    <span className="text-balance">{faq.q}</span>
                    <ChevronDown
                      aria-hidden="true"
                      className="h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 group-open:rotate-180"
                    />
                  </summary>
                  <div className="overflow-hidden">
                    <p className="pb-5 pr-8 text-base leading-relaxed text-slate-600">{faq.a}</p>
                  </div>
                </details>
              ))}
            </div>

            <Link
              href="/faq"
              className="mt-6 inline-flex items-center gap-1.5 text-base font-medium text-[#1d4ed8] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2"
            >
              View all FAQs
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>

          {/* Related links rail */}
          <div className="md:col-span-5">
            <div className="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-6 md:p-8">
              <h3 className="text-lg font-semibold tracking-tight text-slate-900">
                Related reading
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Guides that go deeper on the practices behind this case study.
              </p>

              <ul className="mt-6 space-y-3">
                {relatedLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="group flex min-h-[72px] flex-col justify-center rounded-lg border border-[#e2e8f0] bg-white p-4 transition-colors hover:border-[#1d4ed8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2"
                    >
                      <span className="flex items-center justify-between gap-3">
                        <span className="line-clamp-2 text-balance text-sm font-semibold text-slate-900 group-hover:text-[#1d4ed8]">
                          {item.title}
                        </span>
                        <ArrowRight
                          aria-hidden="true"
                          className="h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#1d4ed8]"
                        />
                      </span>
                      <span className="mt-1 text-sm leading-snug text-slate-600">
                        {item.description}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-6 border-t border-[#e2e8f0] pt-6">
                <Link
                  href="/blog"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#1d4ed8] px-5 py-2.5 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-[#1e40af] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2"
                >
                  Read more on the blog
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
