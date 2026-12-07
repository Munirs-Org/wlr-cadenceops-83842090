"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

type QA = { q: string; a: string };
type Group = { label: string; items: QA[] };

const groups: Group[] = [
  {
    label: "Cost Visibility",
    items: [
      {
        q: "How does multi-cluster cost visibility work across EKS, GKE, and AKS?",
        a: "CadenceOps connects to each cluster's metrics and your cloud billing data, then allocates spend down to namespace, workload, and pod level. The same allocation model runs on EKS, GKE, and AKS, so you get one consistent cost view across every provider and region.",
      },
      {
        q: "How does CadenceOps attribute shared costs like nodes and load balancers?",
        a: "Shared infrastructure such as node overhead, system daemons, and ingress is distributed across the workloads that consume it, using your choice of proportional CPU, memory, or request-based weighting. Idle capacity is reported separately so nothing is silently hidden in a shared bucket.",
      },
    ],
  },
  {
    label: "Rightsizing",
    items: [
      {
        q: "How are CPU and memory utilization baselines measured?",
        a: "CadenceOps samples real usage continuously and builds rolling baselines per workload, covering peak, p95, and steady-state patterns. Recommendations are only issued once a workload has enough observed history, so suggestions reflect actual behavior rather than a single snapshot.",
      },
      {
        q: "How do workload rightsizing recommendations get applied?",
        a: "Recommendations arrive as ready-to-review request and limit changes. You can apply them through your existing GitOps workflow or let CadenceOps stage changes for approval, with rollback guidance if a rightsize turns out too aggressive for a bursty workload.",
      },
    ],
  },
  {
    label: "GPU & Spot Orchestration",
    items: [
      {
        q: "What is GPU efficiency management?",
        a: "CadenceOps tracks GPU utilization per workload and flags jobs that reserve accelerators they barely use. It surfaces consolidation and scheduling opportunities, such as bin-packing smaller training jobs onto the same GPUs, so expensive accelerator capacity is not left idle.",
      },
      {
        q: "How is spot capacity managed without risking availability?",
        a: "The orchestrator classifies workloads by interruption tolerance and places only suitable jobs on spot pools, spreading them across instance types and availability zones. When a spot reclaim event hits, stateless workloads are rescheduled automatically and critical services stay on on-demand capacity.",
      },
    ],
  },
  {
    label: "FinOps Governance",
    items: [
      {
        q: "How do budget alerts and thresholds work?",
        a: "You set budgets per team, namespace, or cluster, and CadenceOps monitors burn rate against them. Alerts fire on forecasted overrun, not just hard limits, giving platform teams time to act before the monthly bill lands.",
      },
      {
        q: "How are spend policies enforced across teams?",
        a: "Policies are expressed as guardrails, such as request ceilings, required cost labels, or spot-only rules for batch workloads. CadenceOps checks deployments against these policies and flags or blocks violations in your delivery pipeline, keeping governance close to where changes happen.",
      },
    ],
  },
];

export default function FaqAccordion() {
  const [open, setOpen] = useState<string | null>("cost-visibility-0");

  const toggle = (id: string) => setOpen((cur) => (cur === id ? null : id));

  return (
    <section
      id="faq-accordion"
      aria-labelledby="faq-accordion-heading"
      className="bg-surface py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto max-w-5xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
            Answers
          </p>
          <h2
            id="faq-accordion-heading"
            className="mt-3 text-balance text-3xl font-semibold tracking-tight text-[#0f172a] md:text-4xl"
          >
            Frequently asked questions
          </h2>

          <div className="mt-12 grid grid-cols-1 gap-x-16 gap-y-16 lg:grid-cols-2">
            {groups.map((group, gi) => (
              <div key={group.label}>
                <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-slate-500">
                  {group.label}
                </h3>
                <div className="mt-4 border-t border-[#e2e8f0]">
                  {group.items.map((item, ii) => {
                    const id = `${gi}-${ii}`;
                    const isOpen = open === id;
                    return (
                      <div key={item.q} className="border-b border-[#e2e8f0]">
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={`faq-panel-${id}`}
                          id={`faq-trigger-${id}`}
                          onClick={() => toggle(id)}
                          className="flex w-full items-center justify-between gap-4 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f1f5f9]"
                        >
                          <span className="min-w-0 text-balance text-lg font-medium text-[#0f172a]">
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
                          id={`faq-panel-${id}`}
                          role="region"
                          aria-labelledby={`faq-trigger-${id}`}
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
