import { GeneratedImage_a53_platform__features_1 } from "../../components/generated-assets";

export default function FeaturesPlatformHero() {
  return (
    <section className="wlr-bg-dots bg-[#f8fafc] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto max-w-3xl text-center grid grid-cols-1 gap-6">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-slate-500">
            CadenceOps Platform
          </p>
          <h1 className="text-4xl md:text-6xl font-semibold tracking-tight text-slate-900 text-balance">
            Kubernetes FinOps &amp; Cloud Spend Control Platform Features
          </h1>
          <p className="text-lg text-slate-600 max-w-xl mx-auto">
            Explore Kubernetes FinOps &amp; Cloud Spend Control Platform Features: cost visibility, rightsizing, autoscaling, and GPU orchestration in one
          </p>
          <div>
            <button
              type="button"
              data-open-quote="CadenceOps Platform"
              data-quote-mode="demo"
              className="inline-flex items-center justify-center rounded-lg bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-transform hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2"
            >
              Start a free cluster audit
            </button>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {["Cost visibility", "Rightsizing", "Autoscaling", "GPU/Spot orchestration", "FinOps governance"].map(
            (item) => (
              <span
                key={item}
                className="inline-flex items-center gap-2 rounded-md border border-[#cbd5e1] bg-white px-3 py-1.5 font-mono text-xs uppercase tracking-wider text-slate-700"
              >
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#1d4ed8]"></span>
                {item}
              </span>
            )
          )}
        </div>

        <div className="mt-14 mx-auto max-w-5xl">
          <div className="overflow-hidden rounded-xl border border-[#cbd5e1] bg-white shadow-sm">
            <GeneratedImage_a53_platform__features_1 />
          </div>
        </div>
      </div>
    </section>
  );
}
