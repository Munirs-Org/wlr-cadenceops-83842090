export default function FaqHero() {
  return (
    <section
      aria-labelledby="faq-hero-heading"
      className="wlr-bg-grid relative overflow-hidden bg-[#f8fafc]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          maskImage: "radial-gradient(ellipse 70% 60% at 50% 40%, black 40%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 60% at 50% 40%, black 40%, transparent 100%)",
        }}
      >
        <div className="absolute left-1/2 top-0 h-full w-px bg-[#cbd5e1]/60" />
        <div className="absolute left-1/4 top-0 h-full w-px bg-[#cbd5e1]/40" />
        <div className="absolute left-3/4 top-0 h-full w-px bg-[#cbd5e1]/40" />
        <div className="absolute left-0 top-1/3 h-px w-full bg-[#cbd5e1]/40" />
        <div className="absolute left-0 top-2/3 h-px w-full bg-[#cbd5e1]/40" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[78svh] max-w-7xl flex-col items-center justify-center px-6 py-20 md:px-12 md:py-28">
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
            className="mt-2 inline-flex items-center justify-center rounded-lg bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-transform hover:bg-[#1e40af] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2"
          >
            Start a free cluster audit
          </button>
        </div>
      </div>
    </section>
  );
}
