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
        a: "CadenceOps connects to your managed Kubernetes APIs and cloud billing feeds, then reconciles per-pod resource consumption with actual line-item spend. Every namespace, workload, and label is attributed a dollar figure, so you can see cost per team, per service, and per cluster in one control plane.",
      },
      {
        q: "How does CadenceOps allocate shared cluster costs to individual teams?",
        a: "Shared overhead such as system daemons, ingress, and idle node capacity is distributed using allocation rules you define: by resource requests, actual usage, or weighted labels. Allocations stay consistent month over month, so chargeback and showback reports remain comparable.",
      },
    ],
  },
  {
    label: "Rightsizing",
    items: [
      {
        q: "How are CPU and memory utilization baselines measured?",
        a: "CadenceOps samples container metrics continuously and builds rolling baselines per workload, covering peak windows, daily cycles, and weekly seasonality. Recommendations are only issued once a workload has enough history to distinguish real demand from noise.",
      },
      {
        q: "How do workload rightsizing recommendations get applied safely?",
        a: "Recommendations ship as proposed request and limit changes with an estimated monthly saving. You can apply them through your existing GitOps pipeline or let CadenceOps roll them out gradually with automatic rollback if utilization or error rates drift outside safe bounds.",
      },
    ],
  },
  {
    label: "GPU & Spot Orchestration",
    items: [
      {
        q: "What is GPU efficiency management?",
        a: "CadenceOps tracks GPU utilization, memory pressure, and scheduling gaps across your accelerator fleets, then flags underused devices and suggests bin-packing, time-slicing, or workload consolidation changes so expensive GPUs are not left idle.",
      },
      {
        q: "How is spot capacity managed without risking availability?",
        a: "The orchestrator spreads stateless and fault-tolerant workloads across spot pools, monitors interruption rates and pricing, and keeps a fallback path to on-demand capacity. Critical workloads can be pinned to stable nodes while batch and CI jobs absorb spot volatility.",
      },
    ],
  },
  {
    label: "FinOps Governance",
    items: [
      {
        q: "How do budget alerts and thresholds work?",
        a: "You set monthly or daily budgets per cluster, namespace, or label. CadenceOps forecasts end-of-period spend from current burn rate and notifies the right channel in Slack or email when a forecast crosses your threshold, before the bill arrives.",
      },
      {
        q: "How are spend policies enforced across teams?",
        a: "Policies such as request-to-usage ratios, mandatory cost labels, and node-type restrictions are defined once and evaluated continuously. Violations surface in a governance dashboard and can block noncompliant deployments through admission controls.",
      },
    ],
  },
];

function AccordionGroup({ group, groupIndex }: { group: Group; groupIndex: number }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div>
      <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-slate-500">
        {group.label}
      </h3>
      <div className="mt-4 border-t border-slate-200">
        {group.items.map((item, i) => {
          const isOpen = open === i;
          const panelId = `faq-panel-${groupIndex}-${i}`;
          const buttonId = `faq-button-${groupIndex}-${i}`;
          return (
            <div key={item.q} className="border-b border-slate-200">
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-4 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:ring-offset-[#f1f5f9]"
              >
                <span className="min-w-0 text-lg font-medium text-slate-900 text-balance">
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
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                hidden={!isOpen}
                className="min-w-0 pb-5 pr-8"
              >
                <p className="text-base leading-relaxed text-slate-600">{item.a}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function FaqAccordion() {
  return (
    <section id="faq-faq-accordion" className="bg-[#f1f5f9] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-5xl mx-auto">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
            Answers
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl text-balance">
            Frequently asked questions
          </h2>
          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-x-16 lg:gap-y-16">
            {GROUPS.map((group, gi) => (
              <AccordionGroup key={group.label} group={group} groupIndex={gi} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
