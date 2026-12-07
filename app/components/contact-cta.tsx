"use client";

import Link from "next/link";

export default function ContactCta() {
  return (
    <section
      aria-labelledby="contact-cta-heading"
      className="w-full bg-[#0f172a] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-2 lg:gap-8">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-400">
              Get started
            </p>
            <h2
              id="contact-cta-heading"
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
              data-quote-mode="quote"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-[8px] bg-[#1d4ed8] px-6 py-3 text-base font-semibold text-[var(--primary-foreground)] transition-transform duration-150 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f172a]"
            >
              Start a free cluster audit
            </button>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-[8px] border border-slate-600 px-6 py-3 text-base font-semibold text-white transition-colors duration-150 hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f172a]"
            >
              Contact the team
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
