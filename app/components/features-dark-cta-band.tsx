export default function FeaturesDarkCtaBand() {
  return (
    <section
      id="features-cta-band"
      aria-labelledby="features-cta-band-heading"
      className="w-full bg-[#0f172a] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
          <div className="min-w-0">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-slate-400">
              Free cluster audit
            </p>
            <h2
              id="features-cta-band-heading"
              className="mt-3 text-balance text-3xl font-semibold tracking-tight text-white md:text-4xl"
            >
              Ready to optimize your Kubernetes infrastructure?
            </h2>
            <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-slate-300">
              Sign up for a free, automated cluster audit and discover savings
              opportunities and performance gains across your multi-cluster
              environment.
            </p>
          </div>

          <div className="flex flex-col items-start gap-3 lg:items-end">
            <button
              type="button"
              data-open-quote="Free cluster audit"
              data-quote-mode="demo"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-[8px] bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Start a free cluster audit
            </button>
            <p className="text-sm text-slate-400">
              Or call{" "}
              <a
                href="tel:+14155550194"
                className="whitespace-nowrap underline underline-offset-4 transition-colors hover:text-white"
              >
                +1 (415) 555-0194
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
