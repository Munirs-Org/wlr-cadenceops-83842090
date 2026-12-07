import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";

export default function ContactCta() {
  return (
    <section
      id="contact-cta"
      aria-labelledby="contact-cta-heading"
      className="w-full bg-[var(--accent)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-300">
              Get started
            </p>
            <h2
              id="contact-cta-heading"
              className="mt-3 text-3xl font-semibold tracking-tight text-white md:text-4xl"
            >
              Start a free cluster audit
            </h2>
            <p className="mt-4 max-w-prose text-base text-slate-200">
              See where your Kubernetes spend is leaking in one read-only pass.
            </p>
          </div>
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-end">
            <button
              type="button"
              data-open-quote
              data-wlr="open-quote"
              data-mode="quote"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[var(--primary-foreground)] px-6 py-3 text-sm font-semibold text-[var(--accent)] transition-transform duration-200 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--accent)]"
            >
              Start a free cluster audit
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md border border-white/40 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--accent)]"
            >
              Contact form
            </Link>
            <a
              href="tel:+14155550194"
              className="inline-flex items-center gap-2 text-sm font-medium text-white underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--accent)]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              +1 (415) 555-0194
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
