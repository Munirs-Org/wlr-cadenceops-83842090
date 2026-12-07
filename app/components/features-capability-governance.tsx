export default function FeaturesCapabilityGovernance() {
  return (
    <section
      id="features-capability-governance"
      aria-labelledby="features-capability-governance-heading"
      className="bg-white py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-12">
          {/* Copy left */}
          <div className="min-w-0">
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

            <ul className="mt-6 space-y-3">
              <li className="flex items-center gap-3 text-sm font-medium text-slate-900">
                <span
                  aria-hidden="true"
                  className="inline-block h-2 w-2 shrink-0 rounded-full bg-[#1d4ed8]"
                />
                Budgeting &amp; alerting
              </li>
              <li className="flex items-center gap-3 text-sm font-medium text-slate-900">
                <span
                  aria-hidden="true"
                  className="inline-block h-2 w-2 shrink-0 rounded-full bg-[#1d4ed8]"
                />
                Policy compliance
              </li>
            </ul>

            <div className="mt-8">
              <button
                type="button"
                data-open-quote="Free cluster audit"
                data-quote-mode="demo"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-lg bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-[#1a45c2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2"
              >
                Start a free cluster audit
              </button>
            </div>
          </div>

          {/* Product panel right */}
          <div className="min-w-0">
            <figure className="overflow-hidden rounded-xl border border-[#e2e8f0] bg-[#f8fafc]">
              <img
                src="/assets/images/platform__features-5__product.webp"
                alt="FinOps governance center showing budget alerts and policy compliance dashboards"
                loading="eager"
                decoding="sync"
                width={1200}
                height={800}
                className="aspect-[3/2] w-full object-cover"
              />
            </figure>
            <p className="mt-3 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-slate-500">
              <span
                aria-hidden="true"
                className="inline-block h-1.5 w-1.5 rounded-full bg-[#1d4ed8]"
              />
              FinOps governance center
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
