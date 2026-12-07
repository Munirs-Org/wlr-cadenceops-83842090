import { Check } from "lucide-react";

const keyPoints = [
  "Plans from 50 to unlimited nodes",
  "Pricing tied to actual waste reduction",
  "No per-seat fees for platform teams",
];

export default function PricingHero() {
  return (
    <section
      className="wlr-bg-dots relative overflow-hidden bg-[var(--color-background)]"
      aria-labelledby="pricing-hero-heading"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 20%, rgba(29,78,216,0.08), transparent 70%)",
          maskImage:
            "radial-gradient(ellipse 90% 80% at 50% 0%, black, transparent 85%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 90% 80% at 50% 0%, black, transparent 85%)",
        }}
      />
      <div className="relative z-10 mx-auto flex min-h-[70svh] max-w-7xl flex-col items-center justify-center px-6 py-20 text-center md:px-12 md:py-28">
        <p className="text-sm font-medium uppercase tracking-widest text-[var(--color-primary)]">
          Kubernetes FinOps Pricing
        </p>
        <h1
          id="pricing-hero-heading"
          className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-balance text-[var(--color-foreground)] md:text-6xl"
        >
          Kubernetes Finops &amp; Cloud Spend Control Pricing
        </h1>
        <p className="mt-6 max-w-xl text-lg text-slate-600">
          Transparent plans for Kubernetes cost visibility, rightsizing, and
          spend governance, priced by cluster size.
        </p>
        <ul
          aria-live="polite"
          className="mt-8 flex flex-col items-center gap-2"
        >
          {keyPoints.map((point) => (
            <li
              key={point}
              className="inline-flex items-center gap-2 text-sm font-medium text-slate-700"
            >
              <Check
                aria-hidden="true"
                className="h-4 w-4 shrink-0 text-[var(--color-primary)]"
              />
              {point}
            </li>
          ))}
        </ul>
        <div className="mt-10">
          <button
            type="button"
            data-open-quote="Free Cluster Audit"
            data-quote-mode="demo"
            className="inline-flex items-center justify-center rounded-md bg-[var(--color-primary)] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 active:bg-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            Start a free cluster audit
          </button>
        </div>
      </div>
    </section>
  );
}
