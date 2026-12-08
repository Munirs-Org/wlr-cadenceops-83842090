import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function FeaturesCapabilityAutoscaling() {
  return (
    <section
      id="capability-autoscaling"
      aria-labelledby="capability-autoscaling-heading"
      className="bg-surface py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-12">
          {/* Copy left */}
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-slate-500">
              03 / Autoscaling
            </p>
            <h2
              id="capability-autoscaling-heading"
              className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl"
            >
              Predictive workload autoscaling
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Scale pods and underlying nodes with high precision, predicting
              spiky workloads and scaling infrastructure exactly when needed.
            </p>
            <ul className="mt-6 space-y-2">
              <li className="flex items-center gap-2 text-sm text-slate-700">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                />
                Predictive scaling
              </li>
              <li className="flex items-center gap-2 text-sm text-slate-700">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                />
                Node pool management
              </li>
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                type="button"
                data-open-quote="Technical architecture demo"
                data-quote-mode="demo"
                className="bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                Book a technical architecture demo
              </Button>
              <Badge variant="outline" className="h-9 items-center px-4 text-xs">
                Scales before the spike
              </Badge>
            </div>
          </div>

          {/* Autoscaling control plane panel right */}
          <div className="overflow-hidden rounded-[14px] border border-[var(--color-border)] bg-[var(--surface-alt)]">
            <div className="flex items-center justify-between border-b border-[var(--color-border)] bg-white px-4 py-3">
              <p className="text-sm font-medium text-slate-900">
                Autoscaling control plane
              </p>
              <Badge variant="secondary" className="text-xs">
                Live
              </Badge>
            </div>
            <div className="p-4 md:p-6">
              <img
                src="/assets/images/platform__features-3__product.webp"
                alt="Autoscaling control plane showing predictive pod and node pool scaling charts"
                width={1200}
                height={800}
                loading="eager"
                decoding="sync"
                className="h-auto w-full rounded-[10px] object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
