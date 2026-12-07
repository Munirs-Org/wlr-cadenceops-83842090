import Link from "next/link";
import { TrendingUp, Server } from "lucide-react";

export default function FeaturesCapabilityAutoscaling() {
  return (
    <section
      id="features-capability-autoscaling"
      className="bg-surface py-20 md:py-28"
      aria-labelledby="features-capability-autoscaling-heading"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-12">
          {/* Copy left */}
          <div>
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-slate-500">
              03 / Autoscaling
            </p>
            <h2
              id="features-capability-autoscaling-heading"
              className="text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl"
            >
              Predictive workload autoscaling
            </h2>
            <p className="mt-4 max-w-prose text-base leading-relaxed text-slate-600">
              Scale pods and underlying nodes with high precision, predicting
              spiky workloads and scaling infrastructure exactly when needed.
            </p>

            <ul className="mt-6 space-y-3">
              <li className="flex items-start gap-3">
                <TrendingUp
                  aria-hidden="true"
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#1d4ed8]"
                />
                <span className="text-sm font-medium text-slate-900">
                  Predictive scaling
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Server
                  aria-hidden="true"
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#1d4ed8]"
                />
                <span className="text-sm font-medium text-slate-900">
                  Node pool management
                </span>
              </li>
            </ul>

            <div className="mt-8">
              <button
                type="button"
                data-open-quote="Technical architecture demo"
                data-quote-mode="demo"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2"
              >
                Book a technical architecture demo
              </button>
            </div>
          </div>

          {/* Autoscaling control plane panel right */}
          <div className="relative overflow-hidden rounded-xl border border-[#cbd5e1] bg-white">
            <img
              src="/assets/images/platform__features-3__product.webp"
              alt="Autoscaling control plane showing predictive pod and node pool scaling charts"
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
