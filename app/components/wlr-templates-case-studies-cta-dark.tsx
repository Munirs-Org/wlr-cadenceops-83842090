"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function WlrTemplatesCaseStudiesCtaDark() {
  return (
    <section
      id="cta-band"
      aria-labelledby="cta-band-heading"
      className="wlr-bg-studio-glow w-full bg-slate-950 py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-7">
            <p className="text-sm font-medium uppercase tracking-widest text-slate-400">
              Start here
            </p>
            <h2
              id="cta-band-heading"
              className="mt-3 text-3xl font-semibold tracking-tight text-white md:text-4xl"
            >
              Run a free cluster audit
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300">
              Get immediate insights into your Kubernetes cost visibility and
              rightsizing potential.
            </p>
          </div>
          <div className="flex flex-col gap-3 md:col-span-5 md:justify-center">
            <Button
              type="button"
              data-open-quote
              data-quote-mode="demo"
              className="w-full whitespace-nowrap bg-[var(--primary)] text-[var(--primary-foreground)] hover:bg-[var(--primary)]/90 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            >
              Start a free cluster audit
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
            </Button>
            <Button
              asChild
              variant="outline"
              className="w-full whitespace-nowrap border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            >
              <Link href="/contact">Book a technical architecture demo</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
