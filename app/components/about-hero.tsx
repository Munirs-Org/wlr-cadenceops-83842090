import { Badge } from "@/components/ui/badge";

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
      className="wlr-bg-dots relative w-full bg-[#f8fafc]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12 py-20 md:py-28">
        <div className="mx-auto max-w-3xl grid grid-cols-1 gap-6 text-center">
          <div className="flex justify-center">
            <Badge
              variant="secondary"
              className="inline-flex max-w-full items-center rounded-full border border-[#e2e8f0] bg-white px-4 py-1.5 text-xs font-mono uppercase tracking-[0.2em] text-slate-500"
            >
              The Platform Engine
            </Badge>
          </div>

          <h1
            id="about-hero-heading"
            className="text-4xl md:text-6xl font-semibold tracking-tight text-slate-900 text-balance"
          >
            About CadenceOps
          </h1>

          <p
            id="about-hero-subheading"
            className="text-lg text-slate-600 max-w-xl mx-auto leading-relaxed"
          >
            We build Kubernetes cost visibility, rightsizing, and autoscaling
            tools for platform engineering teams.
          </p>

          <ul
            aria-label="CadenceOps highlights"
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2"
          >
            {keyPoints.map((point) => (
              <li
                key={point}
                className="flex items-center gap-2 text-sm font-medium text-slate-700"
              >
                <span
                  aria-hidden="true"
                  className="w-1.5 h-1.5 rounded-full bg-blue-600"
                />
                {point}
              </li>
            ))}
          </ul>

          <div className="flex justify-center pt-2">
            <button
              type="button"
              data-open-quote="Technical architecture demo"
              data-quote-mode="demo"
              aria-describedby="about-hero-subheading"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-[8px] bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              Book a technical architecture demo
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
