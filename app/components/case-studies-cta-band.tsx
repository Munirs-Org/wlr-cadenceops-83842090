import Link from "next/link";

export default function CaseStudiesCtaBand() {
  return (
    <section
      aria-labelledby="case-studies-cta-heading"
      className="wlr-bg-studio-glow relative w-full bg-slate-950 py-20 md:py-28"
    >
      <div className="relative mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-8">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-slate-400">
              Next step
            </p>
            <h2
              id="case-studies-cta-heading"
              className="mt-4 text-3xl font-semibold tracking-tight text-white text-balance md:text-5xl"
            >
              Run the free cluster audit on your own clusters.
            </h2>
            <p className="mt-5 max-w-xl text-base text-slate-300">
              Connect a cluster read-only and see where spend leaks in under an
              hour. Questions first? Call{" "}
              <a
                href="tel:+14155550194"
                className="font-medium text-white underline decoration-slate-500 underline-offset-4 hover:decoration-white"
              >
                +1 (415) 555-0194
              </a>{" "}
              or email hello@cadenceops.io.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                data-open-quote
                data-modal-mode="quote"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-lg bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
              >
                Start a free cluster audit
              </button>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-lg border border-slate-600 px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:border-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
              >
                Book a demo
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
