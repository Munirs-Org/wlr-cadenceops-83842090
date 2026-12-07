import Link from "next/link";

export default function WlrTemplatesCaseStudiesCtaDark() {
  return (
    <section
      id="cta-band"
      aria-labelledby="cta-band-heading"
      className="wlr-bg-studio-glow w-full bg-[var(--accent)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-7">
            <p className="text-sm font-medium uppercase tracking-widest text-slate-300">
              Start here
            </p>
            <h2
              id="cta-band-heading"
              className="mt-3 text-3xl font-semibold tracking-tight text-white md:text-4xl"
            >
              Run a free cluster audit
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-200">
              Get immediate insights into your Kubernetes cost visibility and
              rightsizing potential.
            </p>
          </div>
          <div className="flex flex-col gap-3 md:col-span-5 md:justify-center">
            <button
              type="button"
              data-open-quote
              data-quote-mode="demo"
              className="inline-flex w-full items-center justify-center rounded-md bg-[var(--primary)] px-6 py-3 text-base font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary)]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--accent)]"
            >
              Start a free cluster audit
            </button>
            <Link
              href="/contact"
              className="inline-flex w-full items-center justify-center rounded-md border border-white/30 px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--accent)]"
            >
              Book a technical architecture demo
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
