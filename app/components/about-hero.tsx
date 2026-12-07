export default function AboutHero() {
  return (
    <section
      aria-labelledby="about-hero-heading"
      className="wlr-bg-dots relative w-full bg-[#f8fafc] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto grid max-w-3xl grid-cols-1 gap-6 text-center">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-slate-500">
            The Platform Engine
          </p>
          <h1
            id="about-hero-heading"
            className="text-4xl font-semibold tracking-tight text-balance text-slate-900 md:text-6xl"
          >
            About CadenceOps
          </h1>
          <p
            id="about-hero-subheading"
            className="mx-auto max-w-xl text-lg leading-relaxed text-slate-600"
          >
            We build Kubernetes cost visibility, rightsizing, and autoscaling
            tools for platform engineering teams.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              data-open-quote="Technical architecture demo"
              data-quote-mode="demo"
              aria-describedby="about-hero-subheading"
              className="inline-flex items-center justify-center rounded-lg bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-[#1a45c2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              Book a technical architecture demo
            </button>
          </div>
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-2">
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
      </div>
    </section>
  );
}
