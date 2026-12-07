import { Check } from "lucide-react";

const keyPoints = [
  "Direct line to engineers, not sales scripts",
  "Replies within one business day",
  "hello@cadenceops.io",
];

export default function ContactHero() {
  return (
    <section
      className="wlr-bg-dots relative w-full bg-background py-20 md:py-28"
      aria-labelledby="contact-hero-heading"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(29,78,216,0.08), transparent 70%)",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
            Contact CadenceOps
          </p>
          <h1
            id="contact-hero-heading"
            className="mt-4 text-4xl font-semibold tracking-tight text-slate-900 md:text-6xl"
          >
            Contact CadenceOps
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base text-slate-600 md:text-lg">
            Talk to a platform engineer about Kubernetes cost visibility,
            rightsizing, and FinOps governance across EKS, GKE, and AKS.
          </p>
          <div className="mt-8">
            <button
              type="button"
              data-open-quote="Technical architecture demo"
              data-quote-mode="demo"
              className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              Book a technical architecture demo
            </button>
          </div>
          <ul
            aria-live="polite"
            className="mx-auto mt-8 flex max-w-xl flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap"
          >
            {keyPoints.map((point) => (
              <li
                key={point}
                className="inline-flex items-center gap-2 text-sm text-slate-600"
              >
                <Check
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-blue-600"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
