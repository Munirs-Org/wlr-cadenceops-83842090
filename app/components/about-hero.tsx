import Link from "next/link";

export default function AboutHero() {
  return (
    <section
      className="wlr-bg-dots relative w-full bg-[#f8fafc] text-[#0f172a]"
      aria-labelledby="about-hero-heading"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 50% at 50% 0%, rgba(29,78,216,0.08) 0%, rgba(29,78,216,0) 70%)",
        }}
      />
      <div className="relative mx-auto flex min-h-[85svh] max-w-7xl flex-col items-center justify-center px-6 py-20 text-center md:px-12 md:py-28">
        <p className="text-xs font-mono uppercase tracking-[0.2em] text-slate-500">
          The Platform Engine
        </p>
        <h1
          id="about-hero-heading"
          className="mt-6 max-w-3xl text-balance text-4xl font-semibold tracking-tight text-slate-900 md:text-6xl"
        >
          About CadenceOps
        </h1>
        <p
          id="about-hero-subheading"
          className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600"
        >
          We build Kubernetes cost visibility, rightsizing, and autoscaling
          tools for platform engineering teams.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            data-open-quote="Technical architecture demo"
            data-quote-mode="demo"
            aria-describedby="about-hero-subheading"
            className="inline-flex items-center justify-center rounded-md bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            Book a technical architecture demo
          </button>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-md border border-[var(--border)] bg-background px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            Contact the team
          </Link>
        </div>
        <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
          {[
            "Founded by platform engineers",
            "FinOps-grade cost governance",
            "Trusted across B2B engineering teams",
          ].map((point) => (
            <li
              key={point}
              className="flex items-center gap-2 text-sm text-slate-600"
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-blue-600"
              />
              {point}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
