import Link from "next/link";
import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";

export default function CaseStudiesCaseStudyBento() {
  return (
    <section
      id="case-study-grid"
      aria-labelledby="case-study-grid-heading"
      className="w-full bg-[#f1f5f9] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-3xl">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-slate-500">
            Solutions
          </p>
          <h2
            id="case-study-grid-heading"
            className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight text-slate-900"
          >
            Explore Kubernetes FinOps Case Studies
          </h2>
          <p className="mt-4 text-base text-slate-600">
            Four production engagements across EKS, GKE, and AKS with measured
            outcomes.
          </p>
          <div className="mt-6">
            <button
              type="button"
              data-open-quote
              data-quote-mode="quote"
              className="inline-flex items-center justify-center rounded-lg bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              Request an estimate
            </button>
          </div>
        </div>

        <div className="mt-12">
          <DynamicPostFeed postTypeSlug="case-studies" limit={24} />
        </div>

        <p className="mt-10 text-sm text-slate-600">
          Looking for a deeper walkthrough?{" "}
          <Link
            href="/contact"
            className="font-semibold text-[#1d4ed8] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            Contact the CadenceOps team
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
