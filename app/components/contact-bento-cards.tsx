import Link from "next/link";
import { ArrowRight, Gauge, ScanSearch } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const cards = [
  {
    tags: ["Demo", "Working session", "Autoscaling"],
    icon: Gauge,
    title: "Book a technical architecture demo",
    body: "A working session on autoscaling, GPU and spot orchestration with your platform team, mapped to your actual workloads.",
    href: "/contact",
    cta: "Book a demo",
    mode: "demo" as const,
  },
  {
    tags: ["Audit", "Read-only", "Rightsizing"],
    icon: ScanSearch,
    title: "Request a free cluster audit",
    body: "A read-only cost and rightsizing analysis of your EKS, GKE, or AKS estate, delivered with a prioritized savings report.",
    href: "/contact",
    cta: "Start the audit",
    mode: "quote" as const,
  },
];

export default function ContactBentoCards() {
  return (
    <section
      id="direct-channels"
      aria-labelledby="direct-channels-heading"
      className="w-full bg-[var(--color-surface)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
          Two fast paths
        </p>
        <h2
          id="direct-channels-heading"
          className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight text-slate-900"
        >
          Contact Cadenceops Directly
        </h2>
        <p className="mt-4 max-w-2xl text-base text-slate-600">
          Pick the engagement that matches where your platform team is today.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 items-start">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <article
                key={card.title}
                className="group relative flex min-w-0 flex-col overflow-hidden rounded-xl border border-[var(--color-border)] bg-white p-8 transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 focus-within:ring-2 focus-within:ring-[var(--color-primary)] focus-within:ring-inset"
              >
                <div className="flex flex-wrap min-w-0 gap-2">
                  {card.tags.map((tag) => (
                    <Badge
                      key={tag}
                      variant="outline"
                      className="mb-1.5 inline-flex max-w-full truncate rounded-md border-slate-200 bg-slate-50 px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-slate-600"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>

                <div className="mt-4 flex h-11 w-11 items-center justify-center rounded-lg bg-[var(--color-surface)] text-[var(--color-primary)]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>

                <h3 className="mt-5 line-clamp-2 text-balance text-xl font-semibold tracking-tight text-slate-900">
                  {card.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-slate-600">
                  {card.body}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Button
                    type="button"
                    data-open-quote={card.title}
                    data-quote-mode={card.mode}
                    className="relative z-10 whitespace-nowrap shrink-0 rounded-lg bg-[var(--color-primary)] px-5 py-2.5 text-sm font-medium text-[var(--primary-foreground)] hover:bg-blue-800"
                  >
                    {card.cta}
                  </Button>
                  <Link
                    href={card.href}
                    className="relative z-10 inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 underline-offset-4 hover:text-[var(--color-primary)] hover:underline"
                  >
                    Or send a message
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>

                <Link
                  href={card.href}
                  className="absolute inset-0"
                  aria-label={card.title}
                >
                  <span className="sr-only">{card.title}</span>
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
