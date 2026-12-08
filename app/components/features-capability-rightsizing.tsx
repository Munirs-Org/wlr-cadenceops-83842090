import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const keyPoints = ["ML-based optimization", "Resource tuning"];

export default function FeaturesCapabilityRightsizing() {
  return (
    <section
      id="capability-rightsizing"
      aria-labelledby="capability-rightsizing-heading"
      className="bg-white py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-2 md:gap-12">
          {/* Product panel left (mirrored row) */}
          <Card className="overflow-hidden rounded-xl border border-[#e2e8f0] bg-[#f8fafc]">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-slate-900">
                Rightsizing recommendations
              </CardTitle>
              <CardDescription className="text-sm text-slate-600">
                Per-workload CPU and memory recommendations with one-click apply
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-hidden rounded-lg border border-[#e2e8f0] bg-white">
                <img
                  src="/assets/images/platform__features-2__product.webp"
                  alt="Rightsizing panel listing per-workload CPU recommendations with apply actions"
                  loading="eager"
                  decoding="sync"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </CardContent>
          </Card>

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
            <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-slate-600">
              Machine learning adjusts resource requests and limits from
              historical usage and performance metrics to eliminate waste.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {keyPoints.map((point) => (
                <li key={point}>
                  <Badge
                    variant="outline"
                    className="inline-flex max-w-full items-center gap-2 rounded-md border-[#cbd5e1] bg-[#f1f5f9] px-3 py-1.5 text-sm font-medium text-slate-700"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#1d4ed8]"
                    />
                    {point}
                  </Badge>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Button
                type="button"
                data-open-quote="Automated container rightsizing"
                data-quote-mode="demo"
                className="whitespace-nowrap rounded-md bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] shadow-none hover:bg-[#1e40af] focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2"
              >
                Book a technical architecture demo
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
