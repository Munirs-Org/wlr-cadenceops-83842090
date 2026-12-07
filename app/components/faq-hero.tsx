export default function FaqHero() {
  return (
    <section
      className="wlr-bg-grid relative overflow-hidden bg-[#f8fafc] py-20 md:py-28"
      aria-labelledby="faq-hero-heading"
    >
      {/* faint architectural hairlines framing open central negative space */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-6 top-0 hidden h-full w-px bg-[#cbd5e1]/60 md:block" />
        <div className="absolute right-6 top-0 hidden h-full w-px bg-[#cbd5e1]/60 md:block" />
        <div className="absolute left-0 top-24 hidden h-px w-full bg-[#cbd5e1]/40 md:block" />
        <div className="absolute bottom-24 left-0 hidden h-px w-full bg-[#cbd5e1]/40 md:block" />
        {/* faint radial studio glow centered */}
        <div className="absolute left-1/2 top-1/2 h-[720px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#1d4ed8]/[0.06] blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
            CadenceOps FAQ
          </p>
          <h1
            id="faq-hero-heading"
            className="text-balance text-4xl font-semibold tracking-tight text-slate-900 md:text-6xl"
          >
            Kubernetes FinOps FAQ
          </h1>
          <p className="mx-auto max-w-xl text-base text-slate-600 md:text-lg">
            Clear answers on automated cost visibility, rightsizing, GPU and spot
            orchestration, and spend governance for platform teams.
          </p>
          <button
            type="button"
            data-open-quote="Free cluster audit"
            data-quote-mode="quote"
            className="mt-2 inline-flex items-center justify-center rounded-[8px] bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 hover:opacity-90"
          >
            Start a free cluster audit
          </button>
        </div>
      </div>
    </section>
  );
}
