import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const keyPoints = ["Budgeting & alerting", "Policy compliance"];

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
            <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-slate-600">
              Financial guardrails and policies manage Kubernetes spending,
              ensuring compliance and accountability across the organization.
            </p>
            <ul className="mt-6 space-y-3">
              {keyPoints.map((point) => (
                <li key={point} className="flex items-center gap-3">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10">
                    <Check className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-medium text-slate-900">{point}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Button
                type="button"
                data-open-quote="Continuous cloud spend governance"
                data-quote-mode="demo"
                className="whitespace-nowrap shrink-0"
              >
                Start a free cluster audit
              </Button>
            </div>
          </div>

          {/* FinOps Governance Center panel right */}
          <div className="relative">
            <div className="overflow-hidden rounded-xl border border-border bg-white shadow-sm">
              <img
                src="/assets/images/platform__features-5__product.webp"
                alt="FinOps governance center showing compliance score, budget alerts, and policy reports"
                loading="eager"
                decoding="sync"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
