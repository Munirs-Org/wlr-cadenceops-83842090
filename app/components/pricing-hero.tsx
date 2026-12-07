import { Check } from "lucide-react";

const keyPoints = [
  "Plans from 50 to unlimited nodes",
  "Pricing tied to actual waste reduction",
  "No per-seat fees for platform teams",
];

export default function PricingHero() {
  return (
    <section
      className="wlr-bg-dots relative overflow-hidden bg-[#f8fafc]"
      aria-labelledby="pricing-hero-heading"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 30%, rgba(29,78,216,0.08), transparent 70%)",
        }}
      />
      <div className="relative z-10 mx-auto flex min-h-[85svh] max-w-7xl flex-col items-center justify-center px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-[#1d4ed8]">
            Kubernetes FinOps Pricing
          </p>
          <h1
            id="pricing-hero-heading"
            className="text-balance text-4xl font-semibold tracking-tight text-[#0f172a] md:text-6xl"
          >
            Pricing that scales with clusters
          </h1>
          <p className="mx-auto max-w-xl text-lg text-[#475569]">
            Transparent plans for Kubernetes cost visibility, rightsizing, and
            spend governance, priced by cluster size.
          </p>
          <button
            type="button"
            data-open-quote="Free cluster audit"
            data-quote-mode="demo"
            className="mt-2 inline-flex items-center justify-center rounded-lg bg-[#1d4ed8] px-6 py-3 text-base font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-[#1e40af] active:bg-[#1e3a8a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2"
          >
            Start a free cluster audit
          </button>
          <ul
            aria-live="polite"
            className="mt-4 flex flex-col items-center gap-2 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-6"
          >
            {keyPoints.map((point) => (
              <li
                key={point}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#334155]"
              >
                <Check
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-[#1d4ed8]"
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
