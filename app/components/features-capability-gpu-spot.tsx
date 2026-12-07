import Link from "next/link";

export default function FeaturesCapabilityGpuSpot() {
  return (
    <section
      id="capability-gpu-spot"
      aria-labelledby="capability-gpu-spot-heading"
      className="bg-white py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-12">
          {/* Product panel left (mirrored row) */}
          <div className="min-w-0">
            <div className="overflow-hidden rounded-[14px] border border-[#cbd5e1] bg-[#f8fafc]">
              <img
                src="/assets/images/platform__features-4__product.webp"
                alt="GPU and spot fleet manager showing cluster utilization and interruption probability"
                loading="eager"
                decoding="sync"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>

          {/* Copy right */}
          <div className="min-w-0">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-slate-500">
              04 / GPU &amp; Spot
            </p>
            <h2
              id="capability-gpu-spot-heading"
              className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl"
            >
              Optimized GPU &amp; spot fleets
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Orchestrate GPU workloads and leverage spot instances with
              advanced interruption management to cut spend without sacrificing
              reliability.
            </p>

            <ul className="mt-6 space-y-3">
              <li className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="mt-2 inline-block h-2 w-2 shrink-0 rounded-full bg-[#1d4ed8]"
                />
                <span className="text-sm font-medium text-slate-900">
                  GPU resource management
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="mt-2 inline-block h-2 w-2 shrink-0 rounded-full bg-[#1d4ed8]"
                />
                <span className="text-sm font-medium text-slate-900">
                  Spot interruption handling
                </span>
              </li>
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                data-open-quote="Technical architecture demo"
                data-quote-mode="demo"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-[8px] bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2"
              >
                Book a technical architecture demo
              </button>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-[8px] border border-[#cbd5e1] bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition-colors hover:bg-[#f1f5f9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2"
              >
                Talk to our team
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
