"use client";

import { Button } from "@/components/ui/button";

export default function BlogCta() {
  return (
    <section
      id="closing-cta"
      aria-labelledby="closing-cta-heading"
      className="wlr-bg-dots w-full bg-[#f8fafc] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-slate-500">
            CadenceOps
          </p>
          <h2
            id="closing-cta-heading"
            className="mt-4 text-balance text-3xl font-semibold tracking-tight text-slate-900 md:text-5xl"
          >
            Every cluster, every dollar, accounted for
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base text-slate-600 md:text-lg">
            Automated Kubernetes FinOps that rightsizes workloads, orchestrates
            GPU and spot capacity, and governs spend across EKS, GKE, and AKS.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              type="button"
              size="lg"
              aria-haspopup="dialog"
              data-open-quote
              data-quote-mode="demo"
              className="w-full whitespace-nowrap rounded-lg bg-[#1d4ed8] text-[var(--primary-foreground)] focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 sm:w-auto"
              onClick={() => {
                if (typeof window !== "undefined") {
                  window.dispatchEvent(
                    new CustomEvent("wlr:open-quote", {
                      detail: { mode: "demo" },
                    })
                  );
                }
              }}
            >
              Start a free cluster audit
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="w-full whitespace-nowrap rounded-lg border border-[#cbd5e1] bg-white text-slate-900 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 sm:w-auto"
            >
              <a href="/contact">Contact the team</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
