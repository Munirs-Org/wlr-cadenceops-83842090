import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Boxes, Gauge, Layers } from "lucide-react";

export default function WlrTemplatesCaseStudiesHero() {
  return (
    <section
      id="case-study-hero"
      aria-labelledby="case-study-hero-heading"
      className="wlr-bg-dots w-full bg-[#f8fafc] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-8">
          {/* Left copy column */}
          <div className="md:col-span-6">
            <Badge
              variant="secondary"
              className="mb-5 inline-flex max-w-full truncate rounded-full border border-[#e2e8f0] bg-white px-3 py-1 text-xs font-medium uppercase tracking-widest text-slate-500"
            >
              Case Study
            </Badge>
            <h1
              id="case-study-hero-heading"
              className="text-4xl font-semibold tracking-tight text-slate-900 tabular-nums md:text-5xl"
            >
              Cluster Cost, Cut to Size
            </h1>
            <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-slate-600 md:text-lg">
              How a multi-cluster platform team used CadenceOps to unify
              Kubernetes FinOps visibility, rightsizing, and spot orchestration
              across EKS, GKE, and AKS environments.
            </p>
            <div className="mt-8">
              <Button
                type="button"
                data-open-quote="Free cluster audit"
                data-quote-mode="demo"
                className="rounded-lg bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] hover:bg-blue-700 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                Start a free cluster audit
              </Button>
            </div>
          </div>

          {/* Right visual slot: bordered metric placeholder card */}
          <div className="md:col-span-6">
            <div className="flex h-full min-h-[280px] flex-col justify-between rounded-xl border border-[#e2e8f0] bg-white p-8">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium uppercase tracking-widest text-slate-500">
                  Audit snapshot
                </span>
                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#f1f5f9] text-[#1d4ed8]"
                >
                  <Boxes className="h-5 w-5" />
                </span>
              </div>
              <dl className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
                <div>
                  <dt className="text-sm text-slate-500">Clusters connected</dt>
                  <dd className="mt-1 text-3xl font-semibold tracking-tight text-slate-900 tabular-nums">
                    12
                  </dd>
                </div>
                <div>
                  <dt className="text-sm text-slate-500">Idle capacity found</dt>
                  <dd className="mt-1 text-3xl font-semibold tracking-tight text-slate-900 tabular-nums">
                    34%
                  </dd>
                </div>
                <div>
                  <dt className="text-sm text-slate-500">Projected savings</dt>
                  <dd className="mt-1 text-3xl font-semibold tracking-tight text-[#1d4ed8] tabular-nums">
                    28%
                  </dd>
                </div>
              </dl>
              <div className="mt-8 flex items-center gap-4 border-t border-[#e2e8f0] pt-6 text-sm text-slate-600">
                <span className="flex items-center gap-2">
                  <Gauge aria-hidden="true" className="h-4 w-4 text-[#1d4ed8]" />
                  Rightsizing
                </span>
                <span className="flex items-center gap-2">
                  <Layers aria-hidden="true" className="h-4 w-4 text-[#1d4ed8]" />
                  Spot orchestration
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
