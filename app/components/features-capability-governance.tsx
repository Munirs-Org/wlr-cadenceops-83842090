import Link from "next/link";
import { ShieldCheck, BellRing, FileCheck2 } from "lucide-react";

export default function FeaturesCapabilityGovernance() {
  return (
    <section
      id="features-capability-governance"
      aria-labelledby="features-capability-governance-heading"
      className="bg-surface py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-12">
          {/* Copy left */}
          <div>
            <p className="mb-3 text-xs font-mono uppercase tracking-[0.2em] text-slate-500">
              05 / Governance
            </p>
            <h2
              id="features-capability-governance-heading"
              className="text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl"
            >
              Continuous cloud spend governance
            </h2>
            <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-slate-600">
              Financial guardrails and policies manage Kubernetes spending,
              ensuring compliance and accountability across the organization.
            </p>

            <ul className="mt-6 space-y-3">
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-50 text-[#1d4ed8]">
                  <BellRing className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="text-sm font-medium text-slate-900">
                  Budgeting &amp; alerting
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-50 text-[#1d4ed8]">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="text-sm font-medium text-slate-900">
                  Policy compliance
                </span>
              </li>
            </ul>

            <div className="mt-8">
              <button
                type="button"
                data-open-quote="Free cluster audit"
                data-quote-mode="demo"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-lg bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2"
              >
                Start a free cluster audit
              </button>
            </div>
          </div>

          {/* Product panel right */}
          <div className="relative">
            <div className="overflow-hidden rounded-xl border border-[#cbd5e1] bg-white shadow-sm">
              <img
                src="/assets/images/platform__features-5__product.webp"
                alt="FinOps governance center showing compliance score, budget alerts, and policy reports"
                loading="eager"
                decoding="sync"
                className="h-auto w-full object-cover"
              />
            </div>
            <div className="mt-4 flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-slate-500">
              <FileCheck2 className="h-4 w-4 text-[#1d4ed8]" aria-hidden="true" />
              FinOps Governance Center
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
