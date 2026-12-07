import Link from "next/link";

const keyPoints = [
  "Founded by platform engineers",
  "FinOps-grade cost governance",
  "Trusted across B2B engineering teams",
];

export default function AboutHero() {
  return (
    <section
      id="about-hero"
      aria-labelledby="about-hero-heading"
      className="wlr-bg-dots relative overflow-hidden bg-[#f8fafc]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(29,78,216,0.06), transparent 70%)",
        }}
      />
      <div className="relative mx-auto flex min-h-[85svh] max-w-7xl flex-col items-center justify-center px-6 py-20 text-center md:px-12 md:py-28">
        <div className="grid grid-cols-1 gap-6">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-slate-500">
            The Platform Engine
          </p>
          <h1
            id="about-hero-heading"
            className="text-balance text-4xl font-semibold tracking-tight text-slate-900 md:text-6xl"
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
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              data-open-quote="Technical architecture demo"
              data-quote-mode="demo"
              aria-describedby="about-hero-subheading"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-lg bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] shadow-sm transition-colors hover:bg-[#1a44bd] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              Book a technical architecture demo
            </button>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-lg border border-[#cbd5e1] bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              Contact the team
            </Link>
          </div>
          <ul className="mx-auto flex max-w-2xl flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {keyPoints.map((point) => (
              <li
                key={point}
                className="flex items-center gap-2 text-sm text-slate-600"
              >
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600"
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
