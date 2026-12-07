import { ShieldCheck, BellRing } from "lucide-react";

const keyPoints = [
  {
    icon: BellRing,
    title: "Budgeting & alerting",
    body: "Set namespace and team budgets, then get alerted the moment burn rate drifts from plan.",
  },
  {
    icon: ShieldCheck,
    title: "Policy compliance",
    body: "Enforce tagging, ownership, and spend policies so every cluster stays accountable.",
  },
];

export default function FeaturesCapabilityGovernance() {
  return (
    <section
      id="features-capability-governance"
      aria-labelledby="features-capability-governance-heading"
      className="w-full bg-[var(--surface)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-12">
          {/* Copy left */}
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-slate-500">
              05 / Governance
            </p>
            <h2
              id="features-capability-governance-heading"
              className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl"
            >
              Continuous cloud spend governance
            </h2>
            <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-slate-600">
              Financial guardrails and policies manage Kubernetes spending,
              ensuring compliance and accountability across the organization.
            </p>

            <ul className="mt-8 space-y-5">
              {keyPoints.map(({ icon: Icon, title, body }) => (
                <li key={title} className="flex items-start gap-4">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[var(--border)] bg-white text-[var(--primary)]">
                    <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-slate-900">
                      {title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                      {body}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-9">
              <button
                type="button"
                data-open-quote="Free cluster audit"
                data-quote-mode="demo"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-[8px] bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2"
              >
                Start a free cluster audit
              </button>
            </div>
          </div>

          {/* FinOps Governance Center panel right */}
          <div className="relative overflow-hidden rounded-[14px] border border-[var(--border)] bg-white shadow-sm">
            <img
              src="/assets/images/platform__features-5__product.webp"
              alt="FinOps governance center showing compliance score, budget alerts, and policy reports"
              loading="eager"
              decoding="sync"
              className="h-auto w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
