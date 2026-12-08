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
        a: "CadenceOps connects to your managed Kubernetes APIs and cloud billing feeds, then allocates every dollar of compute, storage, and network spend back to the namespace, workload, and team that caused it. The same allocation model runs across EKS, GKE, and AKS so you get one consistent ledger instead of three partial views.",
      },
      {
        q: "How does CadenceOps attribute shared cluster costs to individual teams?",
        a: "Shared costs such as system daemons, ingress, and idle node headroom are distributed using configurable keys, including request-weighted, usage-weighted, or even splits. Each team sees its true fully loaded spend, and finance sees a single reconciled total that matches the cloud bill.",
      },
    ],
  },
  {
    label: "Rightsizing",
    items: [
      {
        q: "How are CPU and memory utilization baselines measured?",
        a: "CadenceOps samples real container metrics continuously and builds rolling baselines at the workload level, filtering out cold starts and burst noise. Recommendations are generated from observed p95 usage plus a safety margin, so requests reflect how workloads actually behave rather than how they were provisioned.",
      },
      {
        q: "How do workload rightsizing recommendations get applied safely?",
        a: "Recommendations ship as reviewable patches to your deployment specs. You can apply them through GitOps, roll them out gradually per namespace, and CadenceOps watches post-change metrics to confirm stability before suggesting the next step down.",
      },
    ],
  },
  {
    label: "GPU & Spot Orchestration",
    items: [
      {
        q: "What is GPU efficiency management?",
        a: "CadenceOps tracks GPU utilization, memory pressure, and queue time per workload, then flags jobs that are over-provisioned or poorly packed. It recommends right-sized GPU requests, time-slicing and sharing strategies, and scheduling changes that raise effective utilization across the fleet.",
      },
      {
        q: "How is spot capacity managed without risking critical workloads?",
        a: "The platform classifies workloads by interruption tolerance, places spot-eligible jobs on spot pools with healthy capacity, and keeps stateful or latency-sensitive services on on-demand capacity. When spot reclaim signals appear, workloads are drained and rescheduled automatically before the node goes away.",
      },
    ],
  },
  {
    label: "FinOps Governance",
    items: [
      {
        q: "How do budget alerts and thresholds work?",
        a: "You set budgets per team, namespace, or cluster, and CadenceOps tracks burn rate against them in real time. Alerts fire at the thresholds you define, with forecasts that show projected month-end spend so you can act before the bill lands, not after.",
      },
      {
        q: "How are spend policies enforced across teams?",
        a: "Policies are expressed as guardrails, such as request ceilings, required cost labels, and spot eligibility rules, and enforced at admission time. Workloads that violate a policy are blocked or flagged with a clear reason, so governance happens in the pipeline instead of in a monthly review meeting.",
      },
    ],
  },
];

export default function FaqAccordion() {
  const [open, setOpen] = useState<string | null>(GROUPS[0].items[0].q);

  return (
    <section
      id="faq-faq-accordion"
      aria-labelledby="faq-accordion-heading"
      className="bg-surface py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
            Answers
          </p>
          <h2
            id="faq-accordion-heading"
            className="mt-3 text-balance font-display text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl"
          >
            Frequently asked questions
          </h2>
        </div>

        <div className="mx-auto mt-14 grid max-w-5xl grid-cols-1 gap-x-16 gap-y-16 lg:grid-cols-2">
          {GROUPS.map((group) => (
            <div key={group.label} className="min-w-0">
              <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-slate-500">
                {group.label}
              </h3>
              <div className="mt-4 border-t border-slate-200">
                {group.items.map((item) => {
                  const isOpen = open === item.q;
                  const panelId = `faq-panel-${item.q
                    .toLowerCase()
                    .replace(/[^a-z0-9]+/g, "-")
                    .replace(/(^-|-$)/g, "")}`;
                  return (
                    <div key={item.q} className="border-b border-slate-200">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpen(isOpen ? null : item.q)}
                        className="flex w-full items-start justify-between gap-4 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                      >
                        <span className="min-w-0 text-balance text-lg font-medium text-slate-900">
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
                        id={panelId}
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
    </section>
  );
}
