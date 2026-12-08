import { Check } from "lucide-react";

const keyPoints = [
  "Direct line to engineers, not sales scripts",
  "Replies within one business day",
  "hello@cadenceops.io",
];

export default function ContactHero() {
  return (
    <section
      id="contact-hero"
      aria-labelledby="contact-hero-heading"
      className="wlr-bg-dots relative w-full bg-[#f8fafc] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto grid max-w-3xl grid-cols-1 items-center justify-items-center gap-6 text-center">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
            Contact CadenceOps
          </p>
          <h1
            id="contact-hero-heading"
            className="text-4xl font-semibold tracking-tight text-slate-900 md:text-6xl"
          >
            Contact CadenceOps
          </h1>
          <p className="mx-auto max-w-xl text-base text-slate-600 md:text-lg">
            Talk to a platform engineer about Kubernetes cost visibility,
            rightsizing, and FinOps governance across EKS, GKE, and AKS.
          </p>
          <button
            type="button"
            data-open-quote="Technical architecture demo"
            data-quote-mode="demo"
            className="mt-2 inline-flex items-center justify-center rounded-[8px] bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2"
          >
            Book a technical architecture demo
          </button>
          <ul
            aria-live="polite"
            className="mt-2 flex flex-col items-center gap-2 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-6"
          >
            {keyPoints.map((point) => (
              <li
                key={point}
                className="flex items-center gap-2 text-sm text-slate-600"
              >
                <Check
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-[#1d4ed8]"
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
