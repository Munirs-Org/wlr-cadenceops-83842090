import Link from "next/link";
import { Check } from "lucide-react";

export default function FeaturesCapabilityGpuSpot() {
  return (
    <section
      id="features-capability-gpu-spot"
      aria-labelledby="features-capability-gpu-spot-heading"
      className="bg-white py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-12">
          {/* Product panel left (mirrored row) */}
          <div className="order-1 min-w-0">
            <div className="overflow-hidden rounded-xl border border-[#cbd5e1] bg-[#f8fafc] shadow-sm">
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
          <div className="order-2 min-w-0">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-slate-500">
              04 / GPU &amp; Spot
            </p>
            <h2
              id="features-capability-gpu-spot-heading"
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
                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#1d4ed8]/10">
                  <Check className="h-3.5 w-3.5 text-[#1d4ed8]" aria-hidden="true" />
                </span>
                <span className="text-sm font-medium text-slate-900">
                  GPU resource management
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#1d4ed8]/10">
                  <Check className="h-3.5 w-3.5 text-[#1d4ed8]" aria-hidden="true" />
                </span>
                <span className="text-sm font-medium text-slate-900">
                  Spot interruption handling
                </span>
              </li>
            </ul>

            <div className="mt-8">
              <button
                type="button"
                data-open-quote="Technical architecture demo"
                data-quote-mode="demo"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-lg bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-[#1e40af] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2"
              >
                Book a technical architecture demo
              </button>
              <Link
                href="/contact"
                className="sr-only"
              >
                Contact CadenceOps
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
