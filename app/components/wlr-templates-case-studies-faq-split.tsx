"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, ArrowRight } from "lucide-react";

const faqs = [
  {
    q: "How does Cluster Cost allocate spend across namespaces?",
    a: "Cluster Cost ingests your cloud billing exports and Kubernetes usage metrics, then attributes every dollar to the namespace, workload, and label that consumed it. Shared platform costs are distributed with configurable allocation rules, so each team sees its true share of the bill.",
  },
  {
    q: "Will rightsizing recommendations disrupt running workloads?",
    a: "No. Recommendations are generated continuously, but changes are applied only through your review workflow. You can stage requests as patches, run them through CI, and roll back instantly if a workload shows pressure after a resize.",
  },
  {
    q: "Does the platform support spot and GPU instances?",
    a: "Yes. Cluster Cost tracks spot interruption rates and GPU utilization alongside standard compute, and its autoscaling policies can shift interruptible workloads to spot capacity while keeping latency-sensitive services on on-demand nodes.",
  },
  {
    q: "How long does onboarding take for an existing cluster?",
    a: "Most teams connect a cluster in under an hour using a lightweight agent or read-only cloud credentials. Historical cost data backfills automatically, so allocation reports and savings recommendations are available within the first day.",
  },
];

const relatedLinks = [
  {
    title: "How to Cut Kubernetes FinOps Waste",
    href: "/blog/how-to-cut-kubernetes-finops-waste",
    description: "A practical teardown of the five most common sources of idle spend.",
  },
  {
    title: "Kubernetes FinOps Implementation Checklist",
    href: "/blog/kubernetes-finops-implementation-checklist",
    description: "The step-by-step rollout sequence we use with platform teams.",
  },
  {
    title: "5 Metrics for Cluster Cost",
    href: "/blog/5-metrics-for-cluster-cost",
    description: "The unit-economics signals that matter once allocation is in place.",
  },
  {
    title: "How Cluster Cost Reduces Operational Spend",
    href: "/blog/how-cluster-cost-reduces-operational-spend",
    description: "Where the savings actually come from, with before-and-after numbers.",
  },
];

export default function WlrTemplatesCaseStudiesFaqSplit() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      id="faq-related"
      aria-labelledby="faq-related-heading"
      className="w-full bg-white py-20 md:py-28"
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
            <p className="mt-4 max-w-[65ch] text-base text-slate-600">
              How the platform behaves in production environments like the one in
              this case study.
            </p>

            <div className="mt-8 divide-y divide-slate-200 border-y border-slate-200">
              {faqs.map((item, i) => {
                const isOpen = open === i;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${i}`}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
                    >
                      <span className="text-base font-medium text-slate-900">
                        {item.q}
                      </span>
                      <ChevronDown
                        aria-hidden="true"
                        className={`h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    <div
                      id={`faq-panel-${i}`}
                      hidden={!isOpen}
                      className="overflow-hidden pb-5 pr-8"
                    >
                      <p className="text-base leading-relaxed text-slate-600">
                        {item.a}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <Link
              href="/faq"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
            >
              View all FAQs
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>

          {/* Related links rail — right column */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 md:p-8">
              <h3 className="text-lg font-semibold tracking-tight text-slate-900">
                Related reading
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Guides from the CadenceOps blog that expand on this case study.
              </p>

              <ul className="mt-6 space-y-3">
                {relatedLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="group flex min-h-[72px] flex-col justify-center rounded-lg border border-slate-200 bg-white p-4 transition-colors hover:border-blue-700/40 hover:bg-blue-50/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
                    >
                      <span className="flex items-center justify-between gap-3">
                        <span className="line-clamp-2 text-balance text-sm font-semibold text-slate-900">
                          {link.title}
                        </span>
                        <ArrowRight
                          aria-hidden="true"
                          className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-blue-700"
                        />
                      </span>
                      <span className="mt-1 text-sm text-slate-600">
                        {link.description}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-8 border-t border-slate-200 pt-6">
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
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
