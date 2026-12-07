import Link from "next/link";

const keyPoints = ["Namespace attribution", "Cost attribution"];

export default function FeaturesCapabilityCostVisibility() {
  return (
    <section
      id="capability-cost-visibility"
      aria-labelledby="capability-cost-visibility-heading"
      className="bg-surface py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-12">
          {/* Copy left */}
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
            <ul className="mt-6 flex flex-wrap gap-2">
              {keyPoints.map((point) => (
                <li
                  key={point}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1.5 text-sm text-slate-700"
                >
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                  />
                  {point}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Link
                href="/pricing"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                See pricing
              </Link>
            </div>
          </div>

          {/* Cost Explorer product panel right */}
          <div className="min-w-0">
            <div className="overflow-hidden rounded-xl border border-border bg-background shadow-sm">
              <img
                src="/assets/images/platform__features-3__product.webp"
                alt="CadenceOps Cost Explorer dashboard showing Kubernetes cost attribution by namespace and pod"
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
