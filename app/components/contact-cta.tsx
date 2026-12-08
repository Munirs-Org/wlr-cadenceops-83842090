"use client";

export default function ContactCta() {
  return (
    <section
      id="closing-cta"
      aria-labelledby="closing-cta-heading"
      className="w-full bg-[#0f172a] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-center lg:gap-8">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-400">
              Get started
            </p>
            <h2
              id="closing-cta-heading"
              className="mt-3 text-3xl font-semibold tracking-tight text-white md:text-4xl"
            >
              Start a free cluster audit
            </h2>
            <p className="mt-4 max-w-prose text-base text-slate-300">
              See where your Kubernetes spend is leaking in one read-only pass.
            </p>
          </div>
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center lg:justify-end">
            <button
              type="button"
              data-open-quote
              className="inline-flex items-center justify-center whitespace-nowrap rounded-md bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-transform duration-150 hover:bg-[#1e50e0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f172a]"
            >
              Start a free cluster audit
            </button>
            <a
              href="tel:+14155550194"
              className="inline-flex items-center gap-2 whitespace-nowrap text-sm font-medium text-slate-300 underline-offset-4 hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f172a] rounded"
            >
              Or call +1 (415) 555-0194
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
