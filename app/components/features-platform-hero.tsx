export default function FeaturesPlatformHero() {
  const ticker = [
    "Cost visibility",
    "Rightsizing",
    "Autoscaling",
    "GPU/Spot orchestration",
    "FinOps governance",
  ];

  return (
    <section
      id="platform-hero"
      aria-labelledby="platform-hero-heading"
      className="wlr-bg-dots relative w-full bg-[#f8fafc] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-slate-500">
            CadenceOps Platform
          </p>
          <h1
            id="platform-hero-heading"
            className="mt-4 text-balance text-4xl font-semibold tracking-tight text-slate-900 md:text-6xl"
          >
            Kubernetes FinOps &amp; Cloud Spend Control Platform Features
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-slate-600">
            Explore Kubernetes FinOps &amp; Cloud Spend Control Platform
            Features: cost visibility, rightsizing, autoscaling, and GPU
            orchestration in one
          </p>
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              data-open-quote="Free cluster audit"
              data-quote-mode="demo"
              className="inline-flex items-center justify-center rounded-[8px] bg-[#1d4ed8] px-6 py-3 text-base font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[#1a45c2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2"
            >
              Start a free cluster audit
            </button>
          </div>
        </div>

        <ul
          aria-label="Platform capabilities"
          className="mt-12 flex flex-wrap items-center justify-center gap-x-3 gap-y-3"
        >
          {ticker.map((item) => (
            <li
              key={item}
              className="inline-flex items-center gap-2 rounded-[6px] border border-[#e2e8f0] bg-white px-3 py-1.5 font-mono text-xs uppercase tracking-[0.12em] text-slate-600"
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
    </section>
  );
}
