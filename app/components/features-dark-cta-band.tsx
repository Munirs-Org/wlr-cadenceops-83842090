"use client";

import { Button } from "@/components/ui/button";

export default function FeaturesDarkCtaBand() {
  return (
    <section
      id="platform-cta-band"
      aria-labelledby="platform-cta-heading"
      className="w-full bg-[var(--neutral-dark)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[1.5fr_1fr] md:items-center md:gap-8">
          <div>
            <p className="mb-3 text-xs font-mono uppercase tracking-[0.2em] text-slate-400">
              Free cluster audit
            </p>
            <h2
              id="platform-cta-heading"
              className="text-3xl md:text-4xl font-semibold tracking-tight text-white text-balance"
            >
              Ready to optimize your Kubernetes infrastructure?
            </h2>
            <p className="mt-4 max-w-xl text-base text-slate-300">
              Sign up for a free, automated cluster audit and discover savings
              opportunities and performance gains across your multi-cluster
              environment.
            </p>
          </div>
          <div className="flex flex-col items-start gap-4 md:items-end">
            <Button
              type="button"
              data-open-quote
              data-quote-mode="demo"
              className="w-full whitespace-nowrap bg-[var(--primary)] text-[var(--primary-foreground)] focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 md:w-auto"
            >
              Start a free cluster audit
            </Button>
            <a
              href="tel:+14155550194"
              className="text-sm text-slate-300 underline-offset-4 hover:text-white hover:underline"
            >
              Or call +1 (415) 555-0194
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
