import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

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
            <div className="mt-6 flex flex-wrap gap-2">
              {keyPoints.map((point) => (
                <Badge
                  key={point}
                  variant="outline"
                  className="inline-flex max-w-full items-center gap-2 border-slate-300 bg-white px-3 py-1.5 text-slate-700"
                >
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--primary)]"
                  />
                  {point}
                </Badge>
              ))}
            </div>
            <div className="mt-8">
              <Link
                href="/pricing"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-[8px] bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]"
              >
                See pricing
              </Link>
            </div>
          </div>
          <Card className="overflow-hidden rounded-[12px] border border-slate-200 bg-white">
            <CardContent className="p-0">
              <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
                <img
                  src="/assets/images/platform__features-3__product.webp"
                  alt="CadenceOps Cost Explorer dashboard showing Kubernetes cost attribution by namespace and pod"
                  loading="eager"
                  decoding="sync"
                  className="h-full w-full object-cover"
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
