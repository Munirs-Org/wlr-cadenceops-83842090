import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const keyPoints = [
  "Plans from 50 to unlimited nodes",
  "Pricing tied to actual waste reduction",
  "No per-seat fees for platform teams",
];

export default function PricingHero() {
  return (
    <section
      aria-labelledby="pricing-hero-heading"
      className="wlr-bg-dots relative overflow-hidden bg-[#f8fafc] py-20 md:py-28"
    >
      {/* soft radial studio glow framing open central negative space */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 55% at 50% 38%, rgba(29,78,216,0.08), transparent 70%)",
        }}
      />
      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto grid max-w-3xl grid-cols-1 items-center justify-items-center gap-6 text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-blue-600">
            Kubernetes FinOps Pricing
          </p>
          <h1
            id="pricing-hero-heading"
            className="text-balance text-4xl font-semibold tracking-tight text-slate-900 md:text-6xl"
          >
            Pricing that scales with clusters
          </h1>
          <p className="mx-auto max-w-xl text-lg text-slate-600">
            Transparent plans for Kubernetes cost visibility, rightsizing, and
            spend governance, priced by cluster size.
          </p>
          <Button
            type="button"
            data-open-quote="Free cluster audit"
            data-quote-mode="demo"
            className="mt-2 rounded-[8px] bg-[#1d4ed8] px-6 py-3 text-base font-semibold text-[var(--primary-foreground)] hover:bg-blue-700 active:bg-blue-800 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            Start a free cluster audit
          </Button>
          <ul
            aria-live="polite"
            className="mt-2 flex flex-col items-center gap-2 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-6"
          >
            {keyPoints.map((point) => (
              <li
                key={point}
                className="flex items-center gap-2 text-sm font-medium text-slate-700"
              >
                <Check
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-blue-600"
                />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
