export default function FeaturesDarkCtaBand() {
  return (
    <section
      id="platform-cta-band"
      aria-labelledby="platform-cta-band-heading"
      className="w-full bg-[#0f172a] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-[1.5fr_1fr] md:gap-8">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-slate-400">
              Free cluster audit
            </p>
            <h2
              id="platform-cta-band-heading"
              className="mt-3 text-3xl font-semibold tracking-tight text-white text-balance md:text-4xl"
            >
              Ready to optimize your Kubernetes infrastructure?
            </h2>
            <p className="mt-4 max-w-xl text-base text-slate-300">
              Sign up for a free, automated cluster audit and discover savings
              opportunities and performance gains across your multi-cluster
              environment.
            </p>
          </div>
          <div className="flex flex-col items-start gap-4 md:items-end">
            <button
              type="button"
              data-open-quote
              data-quote-mode="demo"
              className="inline-flex w-full items-center justify-center whitespace-nowrap rounded-[8px] bg-[var(--primary)] px-6 py-3 text-base font-semibold text-[var(--primary-foreground)] transition-transform duration-150 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f172a] md:w-auto"
            >
              Start a free cluster audit
            </button>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 underline-offset-4 hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded"
            >
              Prefer to talk it through? Contact us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
