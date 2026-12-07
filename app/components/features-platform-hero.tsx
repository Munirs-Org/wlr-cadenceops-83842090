import Link from "next/link";

const tickerItems = [
  "Cost visibility",
  "Rightsizing",
  "Autoscaling",
  "GPU/Spot orchestration",
  "FinOps governance",
];

export default function FeaturesPlatformHero() {
  return (
    <section
      id="features-platform-hero"
      aria-labelledby="features-platform-hero-heading"
      className="wlr-bg-dots relative w-full bg-[#f8fafc]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12 py-20 md:py-28">
        <div className="mx-auto max-w-3xl text-center grid grid-cols-1 gap-6">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-slate-500">
            CadenceOps Platform
          </p>
          <h1
            id="features-platform-hero-heading"
            className="text-4xl md:text-6xl font-semibold tracking-tight text-slate-900 text-balance"
          >
            Kubernetes FinOps &amp; Cloud Spend Control Platform Features
          </h1>
          <p className="text-lg text-slate-600 max-w-xl mx-auto">
            Explore Kubernetes FinOps &amp; Cloud Spend Control Platform
            Features: cost visibility, rightsizing, autoscaling, and GPU
            orchestration in one
          </p>
          <div className="flex justify-center">
            <button
              type="button"
              data-open-quote="Free cluster audit"
              data-quote-mode="demo"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-lg bg-[#1d4ed8] px-6 py-3 text-base font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[#1a45c2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2"
            >
              Start a free cluster audit
            </button>
          </div>
          <ul className="flex flex-wrap items-center justify-center gap-2 pt-2">
            {tickerItems.map((item) => (
              <li
                key={item}
                className="inline-flex items-center gap-2 rounded-md border border-[#cbd5e1] bg-white px-3 py-1.5 font-mono text-xs uppercase tracking-wider text-slate-600"
              >
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[#1d4ed8]"
                />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
