"use client";

import Link from "next/link";
import { ArrowRight, CalendarClock, ScanSearch } from "lucide-react";

const cards = [
  {
    tag: "DEMO",
    title: "Book a technical architecture demo",
    body: "A working session on autoscaling, GPU and spot orchestration with your platform team.",
    icon: CalendarClock,
    mode: "demo" as const,
    href: "/contact",
  },
  {
    tag: "AUDIT",
    title: "Request a free cluster audit",
    body: "Read-only cost and rightsizing analysis of your EKS, GKE, or AKS estate.",
    icon: ScanSearch,
    mode: "quote" as const,
    href: "/contact",
  },
];

export default function ContactBentoCards() {
  return (
    <section
      id="direct-channels"
      aria-labelledby="direct-channels-heading"
      className="w-full bg-surface py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
          Two fast paths
        </p>
        <h2
          id="direct-channels-heading"
          className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight text-slate-900 text-balance"
        >
          Contact CadenceOps Directly
        </h2>
        <p className="mt-4 max-w-2xl text-base text-slate-600">
          Pick the engagement that matches where your platform team is today.
        </p>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 items-start gap-6 md:gap-8">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <article
                key={card.tag}
                className="group relative overflow-hidden rounded-xl border border-slate-200 bg-white p-6 md:p-8 transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-[var(--primary)]"
              >
                <div className="flex flex-wrap min-w-0 gap-2">
                  <span className="mb-1.5 inline-flex max-w-full items-center rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.15em] text-slate-600">
                    {card.tag}
                  </span>
                </div>
                <div className="flex items-start gap-4 min-w-0">
                  <span className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--primary)]/10 text-[var(--primary)]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="line-clamp-2 text-balance text-xl font-semibold tracking-tight text-slate-900">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-base text-slate-600">{card.body}</p>
                  </div>
                </div>
                <div className="relative z-10 mt-6 flex flex-wrap gap-2">
                  <button
                    type="button"
                    data-open-quote={card.title}
                    data-quote-mode={card.mode}
                    className="inline-flex flex-1 min-w-[110px] items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[var(--primary)] px-5 py-2.5 text-sm font-medium text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2"
                  >
                    {card.mode === "demo" ? "Book a demo" : "Get a quote"}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <Link
                    href={card.href}
                    className="inline-flex flex-1 min-w-[110px] items-center justify-center gap-2 whitespace-nowrap rounded-md border border-slate-200 bg-background px-5 py-2.5 text-sm font-medium text-slate-900 transition-colors hover:border-slate-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2"
                  >
                    Contact page
                  </Link>
                </div>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-xl"
                />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
