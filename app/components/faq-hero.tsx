"use client";

import { Button } from "@/components/ui/button";

export default function FaqHero() {
  return (
    <section
      aria-labelledby="faq-hero-heading"
      className="wlr-bg-grid relative overflow-hidden bg-[#f8fafc]"
    >
      {/* drafting-grid hairlines framing open central negative space */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(15,23,42,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,23,42,0.06) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
          maskImage:
            "radial-gradient(ellipse 70% 60% at 50% 45%, transparent 30%, black 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 60% at 50% 45%, transparent 30%, black 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[#e2e8f0]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-[#e2e8f0]"
      />

      <div className="relative z-10 mx-auto flex min-h-[85svh] max-w-7xl flex-col items-center justify-center px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
            CadenceOps FAQ
          </p>
          <h1
            id="faq-hero-heading"
            className="text-balance text-4xl font-semibold tracking-tight text-slate-900 md:text-6xl"
          >
            Kubernetes FinOps FAQ
          </h1>
          <p className="mx-auto max-w-xl text-base text-slate-600 md:text-lg">
            Clear answers on automated cost visibility, rightsizing, GPU and
            spot orchestration, and spend governance for platform teams.
          </p>
          <Button
            type="button"
            data-open-quote="Free cluster audit"
            data-quote-mode="quote"
            className="mt-2 rounded-[8px] bg-[#1d4ed8] px-6 py-3 text-base font-medium text-[var(--primary-foreground)] hover:bg-[#1e40af] focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2"
          >
            Start a free cluster audit
          </Button>
        </div>
      </div>
    </section>
  );
}
