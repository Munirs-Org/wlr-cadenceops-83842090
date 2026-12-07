export default function CaseStudiesHero() {
  return (
    <section className="wlr-bg-dots bg-[var(--background)]">
      <div className="mx-auto max-w-7xl px-6 md:px-12 py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8">
          {/* Left flank */}
          <div className="hidden lg:block lg:col-span-3">
            <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-white">
              <img
                src="/assets/images/solutions__hero__background.webp"
                alt="Platform engineer reviewing cluster cost dashboards on multi-monitor terminal"
                loading="eager"
                decoding="sync"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
          </div>

          {/* Center column */}
          <div className="lg:col-span-6 flex flex-col items-center text-center">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-slate-500">
              Case Studies
            </p>
            <h1 className="mt-4 text-4xl md:text-6xl font-semibold tracking-tight text-slate-900 text-balance">
              Kubernetes FinOps Case Studies
            </h1>
            <p className="mt-4 text-lg text-slate-600 max-w-xl mx-auto">
              How platform teams cut cloud spend with CadenceOps cost visibility, rightsizing, and autoscaling.
            </p>
            <div className="mt-8">
              <button
                type="button"
                data-open-quote="Free cluster audit"
                data-quote-mode="quote"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-lg bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                Start a free cluster audit
              </button>
            </div>
          </div>

          {/* Right flank */}
          <div className="hidden lg:block lg:col-span-3">
            <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-white">
              <img
                src="/assets/images/home__product-grid__card-image-2.webp"
                alt="Close-up of engineer hands typing on laptop keyboard"
                loading="eager"
                decoding="sync"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
