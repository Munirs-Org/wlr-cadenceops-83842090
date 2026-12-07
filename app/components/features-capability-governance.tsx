import Link from "next/link";
import { ShieldCheck, BellRing, ArrowRight } from "lucide-react";

export default function FeaturesCapabilityGovernance() {
  return (
    <section
      id="capability-governance"
      aria-labelledby="capability-governance-heading"
      className="bg-surface py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-12">
          {/* Copy left */}
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-slate-500">
              05 / Governance
            </p>
            <h2
              id="capability-governance-heading"
              className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl"
            >
              Continuous cloud spend governance
            </h2>
            <p className="mt-4 max-w-prose text-base leading-relaxed text-slate-600">
              Financial guardrails and policies manage Kubernetes spending,
              ensuring compliance and accountability across the organization.
            </p>

            <ul className="mt-6 space-y-3">
              <li className="flex items-start gap-3">
                <ShieldCheck
                  aria-hidden="true"
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#1d4ed8]"
                />
                <span className="text-sm font-medium text-slate-900">
                  Budgeting &amp; alerting
                </span>
              </li>
              <li className="flex items-start gap-3">
                <BellRing
                  aria-hidden="true"
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#1d4ed8]"
                />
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
                className="relative z-10 inline-flex items-center gap-2 whitespace-nowrap rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2"
              >
                Start a free cluster audit
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </button>
              <Link
                href="/contact"
                className="relative z-10 ml-4 inline-flex items-center gap-1 text-sm font-medium text-[#1d4ed8] hover:underline"
              >
                Talk to the team
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* FinOps Governance Center panel right */}
          <div className="relative overflow-hidden rounded-xl border border-[#cbd5e1] bg-white shadow-sm">
            <img
              src="/assets/images/platform__features-5__product.webp"
              alt="FinOps governance center showing compliance score, budget alerts, and policy reports"
              loading="eager"
              decoding="sync"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
