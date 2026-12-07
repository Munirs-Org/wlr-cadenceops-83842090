import Link from "next/link";
import { ArrowRight } from "lucide-react";

const keyPoints = ["Namespace attribution", "Cost attribution"];

export default function FeaturesCapabilityCostVisibility() {
  return (
    <section
      id="capability-cost-visibility"
      className="bg-[var(--surface, #f1f5f9)] py-20 md:py-28"
      aria-labelledby="capability-cost-visibility-heading"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-12">
          <div className="min-w-0">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-slate-500">
              01 / Cost visibility
            </p>
            <h2
              id="capability-cost-visibility-heading"
              className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl"
            >
              Gain granular cloud spend control
            </h2>
            <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-slate-600">
              Attribute Kubernetes costs across EKS, GKE, and AKS down to
              namespaces, labels, and pods, with real-time utilization vs
              allocation.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2 min-w-0">
              {keyPoints.map((point) => (
                <li
                  key={point}
                  className="inline-flex max-w-full items-center gap-2 rounded-full border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700"
                >
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--primary, #1d4ed8)]"
                  />
                  <span className="truncate">{point}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Link
                href="/pricing"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-md bg-[var(--primary, #1d4ed8)] px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary, #1d4ed8)]"
              >
                See pricing
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="min-w-0">
            <figure className="overflow-hidden rounded-xl border border-slate-300 bg-white">
              <img
                src="/assets/images/platform__features-3__product.webp"
                alt="CadenceOps Cost Explorer dashboard showing Kubernetes cost attribution by namespace and pod"
                loading="eager"
                decoding="sync"
                width={1200}
                height={800}
                className="aspect-[3/2] w-full object-cover"
              />
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
