import Link from "next/link";

export default function CaseStudiesCtaBand() {
  return (
    <section
      id="case-studies-cta-band"
      aria-labelledby="case-studies-cta-heading"
      className="wlr-bg-studio-glow w-full bg-slate-950 py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-8">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-slate-400">
              Next step
            </p>
            <h2
              id="case-studies-cta-heading"
              className="mt-4 text-3xl md:text-5xl font-semibold tracking-tight text-white text-balance"
            >
              Run the free cluster audit on your own clusters.
            </h2>
            <p className="mt-4 text-base text-slate-300 max-w-xl">
              Connect a cluster read-only and see where spend leaks in under an
              hour. Questions first? Call{" "}
              <a
                href="tel:+14155550194"
                className="font-medium text-white underline decoration-slate-600 underline-offset-4 hover:decoration-white"
              >
                +1 (415) 555-0194
              </a>{" "}
              or email hello@cadenceops.io.
            </p>
          </div>
          <div className="md:col-span-4 flex flex-col items-start md:items-end justify-center gap-4">
            <button
              type="button"
              data-open-quote
              data-quote-mode="quote"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            >
              Start a free cluster audit
            </button>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-md border border-slate-700 bg-transparent px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-slate-500 hover:bg-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            >
              Contact the team
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
