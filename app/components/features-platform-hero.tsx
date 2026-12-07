import { GeneratedImage_a53_platform__features_1 } from "../../components/generated-assets";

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
      id="platform-hero"
      aria-labelledby="platform-hero-heading"
      className="wlr-bg-dots relative w-full bg-[#f8fafc] py-20 md:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(600px 320px at 50% 18%, rgba(29,78,216,0.08), transparent 70%)",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-6 md:px-12">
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
              className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              Start a free cluster audit
            </button>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
          {tickerItems.map((item) => (
            <span
              key={item}
              className="inline-flex items-center gap-2 rounded-md border border-[#e2e8f0] bg-white px-3 py-1.5 font-mono text-xs uppercase tracking-wider text-slate-600"
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-primary"
              />
              {item}
            </span>
          ))}
        </div>

        <div className="relative mx-auto mt-14 max-w-5xl">
          <div className="overflow-hidden rounded-xl border border-[#e2e8f0] bg-white shadow-sm">
            <div className="aspect-[16/9] w-full">
              <GeneratedImage_a53_platform__features_1 />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
