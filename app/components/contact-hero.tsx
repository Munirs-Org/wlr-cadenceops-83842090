"use client";

import { Check } from "lucide-react";

const keyPoints = [
  "Direct line to engineers, not sales scripts",
  "Replies within one business day",
];

export default function ContactHero() {
  return (
    <section className="wlr-bg-dots bg-[#f8fafc] text-[#0f172a]">
      <div className="mx-auto flex min-h-[85svh] max-w-7xl flex-col items-center justify-center px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto grid max-w-3xl grid-cols-1 gap-6 text-center">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
            Contact CadenceOps
          </p>
          <h1
            className="text-4xl font-semibold tracking-[-0.02em] text-slate-900 md:text-6xl"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Talk to an engineer
          </h1>
          <p
            className="mx-auto max-w-xl text-base text-slate-600 md:text-lg"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Talk to a platform engineer about Kubernetes cost visibility,
            rightsizing, and FinOps governance across EKS, GKE, and AKS.
          </p>
          <div className="flex justify-center">
            <button
              type="button"
              data-open-quote="Book a technical architecture demo"
              data-quote-mode="demo"
              className="rounded-lg bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition hover:bg-[#1e40af] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2"
            >
              Book a technical architecture demo
            </button>
          </div>
          <ul
            aria-live="polite"
            className="mx-auto flex flex-col items-center gap-2 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-6"
          >
            {keyPoints.map((point) => (
              <li
                key={point}
                className="flex items-center gap-2 text-sm text-slate-600"
              >
                <Check aria-hidden="true" className="h-4 w-4 text-[#1d4ed8]" />
                {point}
              </li>
            ))}
            <li className="flex items-center gap-2 text-sm text-slate-600">
              <Check aria-hidden="true" className="h-4 w-4 text-[#1d4ed8]" />
              <a
                href="tel:+14155550194"
                className="tabular-nums hover:text-[#1d4ed8]"
              >
                +1 (415) 555-0194
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
