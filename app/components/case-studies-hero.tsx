import { ArrowRight } from "lucide-react";

export default function CaseStudiesHero() {
  return (
    <section
      className="wlr-bg-dots bg-[var(--background)]"
      aria-labelledby="case-studies-hero-heading"
    >
      <div className="mx-auto max-w-7xl px-6 py-20 md:px-12 md:py-28">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left flank tile */}
          <div className="hidden lg:col-span-3 lg:block">
            <div className="overflow-hidden rounded-[14px] border border-[var(--border)] bg-white">
              <img
                src="/assets/images/solutions__hero__background.webp"
                alt="Platform engineer reviewing cluster cost dashboards on multi-monitor terminal"
                loading="eager"
                decoding="sync"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
          </div>

          {/* Centered column */}
          <div className="flex flex-col items-center text-center lg:col-span-6">
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-slate-500">
              Case Studies
            </p>
            <h1
              id="case-studies-hero-heading"
              className="text-balance text-4xl font-semibold tracking-tight text-slate-900 md:text-6xl"
            >
              Kubernetes FinOps Case Studies
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-lg text-slate-600">
              How platform teams cut cloud spend with CadenceOps cost
              visibility, rightsizing, and autoscaling.
            </p>
            <button
              type="button"
              data-open-quote="Free cluster audit"
              data-quote-mode="quote"
              className="mt-8 inline-flex items-center gap-2 whitespace-nowrap rounded-[8px] bg-[var(--primary)] px-6 py-3 text-base font-semibold text-[var(--primary-foreground)] transition-transform hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              Start a free cluster audit
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Right flank tile */}
          <div className="hidden lg:col-span-3 lg:block">
            <div className="overflow-hidden rounded-[14px] border border-[var(--border)] bg-white">
              <img
                src="/assets/images/home__product-grid__card-image-2.webp"
                alt="Close-up of engineer hands typing on laptop keyboard"
                loading="eager"
                decoding="sync"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
