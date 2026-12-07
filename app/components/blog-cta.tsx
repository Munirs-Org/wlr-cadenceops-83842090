export default function BlogCta() {
  return (
    <section
      className="wlr-bg-dots bg-background py-20 md:py-28"
      aria-labelledby="blog-cta-heading"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-slate-500">
            CadenceOps
          </p>
          <h2
            id="blog-cta-heading"
            className="mt-4 text-3xl font-semibold tracking-tight text-balance text-slate-900 md:text-5xl"
          >
            Every cluster, every dollar, accounted for
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base text-slate-600 md:text-lg">
            Automated Kubernetes FinOps that rightsizes workloads, orchestrates
            GPU and spot capacity, and governs spend across EKS, GKE, and AKS.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <button
              type="button"
              data-open-quote
              aria-haspopup="dialog"
              className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-base font-medium text-primary-foreground transition-transform hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              Start a free cluster audit
            </button>
            <a
              href="/contact"
              className="inline-flex items-center justify-center rounded-md border border-border bg-background px-6 py-3 text-base font-medium text-foreground transition-colors hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              Contact the team
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
