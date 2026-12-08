import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const keyPoints = [
  "GPU resource management",
  "Spot interruption handling",
];

export default function FeaturesCapabilityGpuSpot() {
  return (
    <section
      id="capability-gpu-spot"
      aria-labelledby="capability-gpu-spot-heading"
      className="bg-[var(--surface-alt)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-12">
          {/* Product panel left (mirrored row) */}
          <Card className="overflow-hidden rounded-[14px] border border-[var(--border)] bg-white shadow-none">
            <CardContent className="p-0">
              <div className="aspect-[4/3] w-full overflow-hidden bg-[var(--surface)]">
                <img
                  src="/assets/images/platform__features-4__product.webp"
                  alt="GPU and spot fleet manager showing cluster utilization and interruption probability"
                  loading="eager"
                  decoding="sync"
                  className="h-full w-full object-cover"
                />
              </div>
            </CardContent>
          </Card>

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
            <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-slate-600">
              Orchestrate GPU workloads and leverage spot instances with advanced
              interruption management to cut spend without sacrificing reliability.
            </p>

            <ul className="mt-6 space-y-3">
              {keyPoints.map((point) => (
                <li key={point} className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="inline-block h-2 w-2 shrink-0 rounded-full bg-[var(--primary)]"
                  />
                  <span className="text-sm font-medium text-slate-900">{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                type="button"
                data-open-quote="Technical architecture demo"
                data-quote-mode="demo"
                className="whitespace-nowrap rounded-[8px] bg-[var(--primary)] px-5 text-[var(--primary-foreground)] hover:bg-[var(--primary)]/90 focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2"
              >
                Book a technical architecture demo
              </Button>
              <Badge
                variant="outline"
                className="rounded-[6px] border-[var(--border)] text-slate-600"
              >
                GPU &amp; Spot Fleet Manager
              </Badge>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
