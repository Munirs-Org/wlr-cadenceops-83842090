import { Check } from "lucide-react";

const keyPoints = [
  "Plans from 50 to unlimited nodes",
  "Pricing tied to actual waste reduction",
  "No per-seat fees for platform teams",
];

export default function PricingHero() {
  return (
    <section
      className="wlr-bg-dots relative overflow-hidden bg-[#f8fafc] py-20 md:py-28"
      aria-labelledby="pricing-hero-heading"
    >
      {/* soft radial studio glow framing open central negative space */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 38%, rgba(29,78,216,0.10), transparent 70%)",
        }}
      />
      {/* soft radial mask fading the dot texture toward the fold */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 75% 70% at 50% 30%, transparent 40%, #f8fafc 100%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto grid max-w-3xl grid-cols-1 gap-6 text-center">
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

          <div className="flex flex-col items-center gap-6">
            <button
              type="button"
              data-open-quote="Free cluster audit"
              data-quote-mode="demo"
              className="inline-flex items-center justify-center rounded-md bg-[var(--primary)] px-6 py-3 text-base font-semibold text-[var(--primary-foreground)] transition-colors duration-200 hover:bg-blue-700 active:bg-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              Start a free cluster audit
            </button>

            <ul
              aria-live="polite"
              className="flex flex-col items-center gap-2 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-6"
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
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
