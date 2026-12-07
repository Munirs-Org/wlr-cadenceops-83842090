import { Check } from "lucide-react";

export default function FaqHero() {
  return (
    <section
      id="faq-hero"
      className="wlr-bg-grid relative overflow-hidden bg-[var(--background)]"
      aria-labelledby="faq-hero-heading"
    >
      {/* faint architectural hairlines framing central negative space */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-[var(--border)] opacity-60" />
        <div className="absolute left-6 md:left-24 top-0 h-full w-px bg-[var(--border)] opacity-40" />
        <div className="absolute right-6 md:right-24 top-0 h-full w-px bg-[var(--border)] opacity-40" />
        <div className="absolute inset-x-0 top-28 h-px bg-[var(--border)] opacity-40" />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 50% 45%, rgba(29,78,216,0.06), transparent 70%)",
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-32"
          style={{
            background:
              "linear-gradient(to bottom, transparent, var(--background))",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[78svh] max-w-7xl flex-col items-center justify-center px-6 py-20 text-center md:px-12 md:py-28">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-6">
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

          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-slate-600">
            {[
              "Cost visibility",
              "Rightsizing",
              "Autoscaling",
              "GPU and spot orchestration",
            ].map((point) => (
              <li key={point} className="flex items-center gap-2">
                <Check
                  className="h-4 w-4 shrink-0 text-[var(--primary)]"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <button
            type="button"
            data-open-quote="Free cluster audit"
            data-quote-mode="quote"
            className="mt-2 inline-flex items-center justify-center gap-2 rounded-[8px] bg-[var(--primary)] px-6 py-3 text-sm font-medium text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            Start a free cluster audit
          </button>
        </div>
      </div>
    </section>
  );
}
