import Link from "next/link";

export default function FeaturesCapabilityRightsizing() {
  return (
    <section
      id="capability-rightsizing"
      aria-labelledby="capability-rightsizing-heading"
      className="w-full bg-[#e2e8f0] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-12">
          {/* Product panel left */}
          <div className="order-2 md:order-1">
            <div className="overflow-hidden rounded-xl border border-[#cbd5e1] bg-white shadow-sm">
              <div className="flex items-center justify-between border-b border-[#e2e8f0] bg-[#f8fafc] px-4 py-3">
                <span className="text-xs font-mono uppercase tracking-[0.2em] text-slate-500">
                  Rightsizing recommendations
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#cbd5e1] bg-white px-2.5 py-1 text-xs text-slate-600">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#1d4ed8]" aria-hidden="true" />
                  Live
                </span>
              </div>
              <img
                src="/assets/images/platform__features-2__product.webp"
                alt="Rightsizing panel listing per-workload CPU recommendations with apply actions"
                loading="eager"
                decoding="sync"
                className="h-auto w-full object-cover"
              />
            </div>
          </div>

          {/* Copy right (mirrored) */}
          <div className="order-1 md:order-2">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-slate-500">
              02 / Rightsizing
            </p>
            <h2
              id="capability-rightsizing-heading"
              className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl"
            >
              Automated container rightsizing
            </h2>
            <p className="mt-4 max-w-prose text-base leading-relaxed text-slate-600">
              Machine learning adjusts resource requests and limits from historical usage and
              performance metrics to eliminate waste.
            </p>

            <ul className="mt-6 space-y-3">
              <li className="flex items-center gap-2.5 text-sm text-slate-700">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#1d4ed8]" aria-hidden="true" />
                ML-based optimization
              </li>
              <li className="flex items-center gap-2.5 text-sm text-slate-700">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#1d4ed8]" aria-hidden="true" />
                Resource tuning
              </li>
            </ul>

            <div className="mt-8">
              <button
                type="button"
                data-open-quote="Technical architecture demo"
                data-quote-mode="demo"
                className="relative z-10 inline-flex items-center justify-center whitespace-nowrap rounded-lg bg-[#1d4ed8] px-5 py-3 text-sm font-medium text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2"
              >
                Book a technical architecture demo
              </button>
              <Link
                href="/contact"
                className="ml-4 inline-flex items-center whitespace-nowrap text-sm font-medium text-slate-700 underline-offset-4 hover:underline"
              >
                Or send us a message
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
