"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";

export default function CaseStudiesCtaBand({ className }: { className?: string }) {
  return (
    <section
      className={`w-full bg-slate-950 wlr-bg-studio-glow ${className ?? ""}`}
      aria-labelledby="case-studies-cta-heading"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12 py-20 md:py-28">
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
            <p className="mt-5 text-base text-slate-300 max-w-xl">
              Connect a cluster read-only and see where spend leaks in under an
              hour. Questions first? Call{" "}
              <a
                href="tel:+14155550194"
                className="font-medium text-white underline decoration-slate-500 underline-offset-4 hover:decoration-white"
              >
                +1 (415) 555-0194
              </a>{" "}
              or use the contact form.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button
                type="button"
                size="lg"
                data-open-quote
                onClick={() => {
                  window.dispatchEvent(
                    new CustomEvent("wlr:open-quote", { detail: { mode: "quote" } })
                  );
                }}
                className="bg-primary text-primary-foreground focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 whitespace-nowrap"
              >
                Start a free cluster audit
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </Button>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-sm font-medium text-slate-200 hover:text-white transition-colors"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Contact the team
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
