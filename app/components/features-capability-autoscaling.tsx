import Link from "next/link";
import { TrendingUp, Server } from "lucide-react";

export default function FeaturesCapabilityAutoscaling() {
  return (
    <section
      id="features-capability-autoscaling"
      aria-labelledby="features-capability-autoscaling-heading"
      className="bg-[var(--color-surface)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-12">
          {/* Copy left */}
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-slate-500">
              03 / Autoscaling
            </p>
            <h2
              id="features-capability-autoscaling-heading"
              className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl"
            >
              Predictive workload autoscaling
            </h2>
            <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-slate-600">
              Scale pods and underlying nodes with high precision, predicting
              spiky workloads and scaling infrastructure exactly when needed.
            </p>

            <ul className="mt-6 space-y-3">
              <li className="flex items-center gap-3 text-sm font-medium text-slate-900">
                <TrendingUp
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-[var(--color-primary)]"
                />
                Predictive scaling
              </li>
              <li className="flex items-center gap-3 text-sm font-medium text-slate-900">
                <Server
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-[var(--color-primary)]"
                />
                Node pool management
              </li>
            </ul>

            <div className="mt-8">
              <button
                type="button"
                data-open-quote="Technical architecture demo"
                data-quote-mode="demo"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-[8px] bg-[var(--color-primary)] px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2"
              >
                Book a technical architecture demo
              </button>
              <Link
                href="/contact"
                className="ml-4 inline-flex items-center justify-center whitespace-nowrap rounded-[8px] border border-[var(--color-border)] bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2"
              >
                Contact us
              </Link>
            </div>
          </div>

          {/* Autoscaling control plane panel right */}
          <div className="overflow-hidden rounded-[14px] border border-[var(--color-border)] bg-white">
            <img
              src="/assets/images/platform__features-3__product.webp"
              alt="Autoscaling control plane showing predictive pod and node pool scaling charts"
              loading="eager"
              decoding="sync"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
