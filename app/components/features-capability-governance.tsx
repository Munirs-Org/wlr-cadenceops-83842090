import { CheckCircle2 } from "lucide-react";

const keyPoints = [
  "Budgeting & alerting",
  "Policy compliance",
];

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
          <div className="min-w-0">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-slate-500">
              05 / Governance
            </p>
            <h2
              id="capability-governance-heading"
              className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl"
            >
              Continuous cloud spend governance
            </h2>
            <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-slate-600">
              Financial guardrails and policies manage Kubernetes spending,
              ensuring compliance and accountability across the organization.
            </p>
            <ul className="mt-6 space-y-2">
              {keyPoints.map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-2 text-sm text-slate-700"
                >
                  <CheckCircle2
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-[#1d4ed8]"
                  />
                  {point}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <button
                type="button"
                data-open-quote="Continuous cloud spend governance"
                data-quote-mode="demo"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-[8px] bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d4ed8]"
              >
                Start a free cluster audit
              </button>
            </div>
          </div>

          {/* Governance panel right */}
          <div className="overflow-hidden rounded-[14px] border border-[#e2e8f0] bg-white">
            <div className="flex items-center justify-between border-b border-[#e2e8f0] bg-white px-4 py-3">
              <p className="text-sm font-medium text-slate-900">
                Cloud FinOps Governance Center
              </p>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f1f5f9] px-2.5 py-1 text-xs font-medium text-slate-600">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[#1d4ed8]"
                />
                Live
              </span>
            </div>
            <div className="p-4 md:p-6">
              <div className="overflow-hidden rounded-[10px] border border-[#e2e8f0] bg-[#f8fafc]">
                <img
                  src="/assets/images/platform__features-5__product.webp"
                  alt="Governance dashboard showing budget alerts, policy compliance status, and spend attribution reports"
                  loading="eager"
                  decoding="sync"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
