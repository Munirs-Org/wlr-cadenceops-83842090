import Link from "next/link";

export default function CaseStudiesHero() {
  return (
    <section
      className="wlr-bg-dots relative w-full bg-[var(--background)] py-20 md:py-28"
      aria-labelledby="case-studies-hero-heading"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(29,78,216,0.06),transparent_65%)]" />
      <div className="relative mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left flank tile */}
          <div className="hidden lg:col-span-3 lg:block">
            <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] shadow-sm">
              <img
                src="/assets/images/solutions__hero__background.webp"
                alt="Platform engineer reviewing cluster cost dashboards on multi-monitor terminal"
                loading="eager"
                decoding="sync"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>

          {/* Centered column */}
          <div className="flex flex-col items-center text-center lg:col-span-6">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-slate-500">
              Case Studies
            </p>
            <h1
              id="case-studies-hero-heading"
              className="mt-4 text-balance text-4xl font-semibold tracking-tight text-slate-900 md:text-6xl"
            >
              Kubernetes FinOps Case Studies
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-lg text-slate-600">
              How platform teams cut cloud spend with CadenceOps cost visibility, rightsizing, and autoscaling.
            </p>
            <div className="mt-8">
              <button
                type="button"
                data-open-quote="Free cluster audit"
                data-quote-mode="quote"
                className="inline-flex items-center justify-center rounded-lg bg-[var(--primary)] px-6 py-3 text-base font-semibold text-[var(--primary-foreground)] transition-transform hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                Start a free cluster audit
              </button>
            </div>
            <p className="mt-4 text-sm text-slate-500">
              Prefer to write to us first?{" "}
              <Link
                href="/contact"
                className="font-medium text-[var(--primary)] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                Contact CadenceOps
              </Link>
            </p>
          </div>

          {/* Right flank tile */}
          <div className="hidden lg:col-span-3 lg:block">
            <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] shadow-sm">
              <img
                src="/assets/images/home__product-grid__card-image-2.webp"
                alt="Close-up of engineer hands typing on laptop keyboard"
                loading="eager"
                decoding="sync"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
