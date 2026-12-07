import Link from "next/link";

export default function FeaturesCapabilityRightsizing() {
  return (
    <section
      id="capability-rightsizing"
      aria-labelledby="capability-rightsizing-heading"
      className="bg-white py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-12">
          {/* Product panel left (mirrored row) */}
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 shadow-sm">
            <img
              src="/assets/images/platform__features-2__product.webp"
              alt="Rightsizing panel listing per-workload CPU recommendations with apply actions"
              loading="eager"
              decoding="sync"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>

          {/* Copy right */}
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-slate-500">
              02 / Rightsizing
            </p>
            <h2
              id="capability-rightsizing-heading"
              className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl"
            >
              Automated container rightsizing
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Machine learning adjusts resource requests and limits from
              historical usage and performance metrics to eliminate waste.
            </p>

            <ul className="mt-6 space-y-3">
              <li className="flex items-center gap-3 text-sm text-slate-700">
                <span
                  aria-hidden="true"
                  className="inline-block h-2 w-2 shrink-0 rounded-full bg-[#1d4ed8]"
                />
                ML-based optimization
              </li>
              <li className="flex items-center gap-3 text-sm text-slate-700">
                <span
                  aria-hidden="true"
                  className="inline-block h-2 w-2 shrink-0 rounded-full bg-[#1d4ed8]"
                />
                Resource tuning
              </li>
            </ul>

            <div className="mt-8">
              <button
                type="button"
                data-open-quote="Technical architecture demo"
                data-quote-mode="demo"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-lg bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2"
              >
                Book a technical architecture demo
              </button>
              <Link
                href="/contact"
                className="ml-4 inline-flex items-center justify-center whitespace-nowrap rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2"
              >
                Talk to us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
