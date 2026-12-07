"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

type QA = { q: string; a: string };
type Group = { label: string; items: QA[] };

const GROUPS: Group[] = [
  {
    label: "Cost Visibility",
    items: [
      {
        q: "How does multi-cluster cost visibility work across EKS, GKE, and AKS?",
        a: "CadenceOps connects to your managed Kubernetes APIs and cloud billing feeds, then reconciles per-pod resource usage with actual line-item spend. Every namespace, workload, and label is attributed a dollar figure, so you see one governed ledger across all clusters and providers.",
      },
      {
        q: "How does CadenceOps allocate shared cluster costs?",
        a: "Shared overhead such as system daemons, ingress, and idle node capacity is distributed using allocation rules you define, whether by namespace, team, label, or fixed percentage. Allocations stay consistent over time so month-over-month comparisons remain trustworthy.",
      },
    ],
  },
  {
    label: "Rightsizing",
    items: [
      {
        q: "How are CPU and memory utilization baselines measured?",
        a: "CadenceOps samples real usage metrics continuously and builds rolling baselines per workload, covering peak, p95, and steady-state behavior. Recommendations are only surfaced once a baseline is statistically stable, so you never rightsize against noisy or incomplete data.",
      },
      {
        q: "How do workload rightsizing recommendations get applied safely?",
        a: "Recommendations ship as reviewable requests and limits changes with predicted savings attached. You can apply them through GitOps pull requests or one-click rollout, with automatic rollback windows if a workload shows throttling or OOM risk after the change.",
      },
    ],
  },
  {
    label: "GPU & Spot Orchestration",
    items: [
      {
        q: "What is GPU efficiency management?",
        a: "CadenceOps tracks GPU utilization, memory pressure, and scheduling gaps across your accelerator fleet, then flags underused devices and suggests bin-packing, time-slicing, or right-sized instance mixes. The goal is simple: fewer idle GPUs for the same training and inference throughput.",
      },
      {
        q: "How is spot capacity managed without risking availability?",
        a: "The orchestrator blends spot, reserved, and on-demand capacity using your fault-tolerance settings. Stateful and latency-sensitive workloads stay on stable capacity, while interruptible jobs are packed onto spot pools with automatic rescheduling when a node is reclaimed.",
      },
    ],
  },
  {
    label: "FinOps Governance",
    items: [
      {
        q: "How do budget alerts and thresholds work?",
        a: "Set budgets per team, namespace, or cluster and CadenceOps monitors burn rate against them. Alerts fire on forecasted overruns, not just hard limits, giving you days of lead time to adjust workloads before the invoice lands.",
      },
      {
        q: "How are spend policies enforced across teams?",
        a: "Policies are expressed as guardrails, such as maximum node sizes, required cost labels, or approved instance families, and enforced at admission time. Requests that violate a policy are blocked or flagged for review, keeping every cluster aligned with your FinOps standards.",
      },
    ],
  },
];

export default function FaqAccordion() {
  const [open, setOpen] = useState<string | null>("Cost Visibility-0");

  return (
    <section
      id="faq-faq-accordion"
      aria-labelledby="faq-accordion-heading"
      className="w-full bg-[var(--color-surface)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto max-w-5xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
            Answers
          </p>
          <h2
            id="faq-accordion-heading"
            className="mt-3 text-3xl font-semibold tracking-tight text-[#0f172a] md:text-4xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Frequently asked questions
          </h2>

          <div className="mt-12 grid grid-cols-1 gap-x-16 gap-y-16 lg:grid-cols-2">
            {GROUPS.map((group) => (
              <div key={group.label} className="min-w-0">
                <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-slate-500">
                  {group.label}
                </h3>
                <div className="mt-4 border-t border-[var(--color-border)]">
                  {group.items.map((item, i) => {
                    const key = `${group.label}-${i}`;
                    const isOpen = open === key;
                    return (
                      <div
                        key={key}
                        className="border-b border-[var(--color-border)]"
                      >
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={`faq-panel-${i}-${group.label.replace(/[^a-z]/gi, "")}`}
                          onClick={() => setOpen(isOpen ? null : key)}
                          className="flex w-full items-start justify-between gap-4 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-surface)]"
                        >
                          <span className="min-w-0 text-lg font-medium text-[#0f172a] text-balance">
                            {item.q}
                          </span>
                          <ChevronDown
                            aria-hidden="true"
                            className={`mt-1 h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 ${
                              isOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                        <div
                          id={`faq-panel-${i}-${group.label.replace(/[^a-z]/gi, "")}`}
                          hidden={!isOpen}
                          className="min-w-0 pb-5 pr-8"
                        >
                          <p className="text-base leading-relaxed text-slate-600">
                            {item.a}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
