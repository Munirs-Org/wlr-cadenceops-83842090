import Link from "next/link";
import { ArrowRight, Gauge, ClipboardCheck } from "lucide-react";

const cards = [
  {
    tags: ["Demo", "Autoscaling", "GPU & Spot"],
    icon: Gauge,
    title: "Book a technical architecture demo",
    body: "A working session on autoscaling, GPU and spot orchestration with your platform team, mapped to your EKS, GKE, or AKS estate.",
    cta: "Book a demo",
    mode: "demo",
  },
  {
    tags: ["Audit", "Rightsizing", "Cost Visibility"],
    icon: ClipboardCheck,
    title: "Request a free cluster audit",
    body: "A read-only cost and rightsizing analysis of your clusters, surfacing idle capacity, over-provisioned workloads, and quick-win savings.",
    cta: "Start the audit",
    mode: "quote",
  },
];

export default function ContactBentoCards() {
  return (
    <section id="direct-channels" className="w-full bg-[var(--surface)] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
          Two fast paths
        </p>
        <h2 className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight text-slate-900">
          Contact Cadenceops Directly
        </h2>
        <p className="mt-4 max-w-2xl text-base text-slate-600">
          Pick the engagement that matches where your platform team is today.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <article
                key={card.title}
                className="group relative flex min-w-0 flex-col overflow-hidden rounded-xl border border-[var(--border)] bg-white p-8 transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-[var(--primary)]"
              >
                <div className="mb-4 flex flex-wrap min-w-0 gap-2">
                  {card.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex max-w-full items-center truncate rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-slate-600"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-lg bg-[var(--primary)]/10 text-[var(--primary)]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>

                <h3 className="text-xl font-semibold tracking-tight text-slate-900 line-clamp-2 text-balance">
                  {card.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-slate-600">{card.body}</p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    data-open-quote={card.title}
                    data-quote-mode={card.mode}
                    className="relative z-10 inline-flex min-w-[110px] items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[var(--primary)] px-5 py-2.5 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2"
                  >
                    {card.cta}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <Link
                    href="/contact"
                    className="relative z-10 inline-flex min-w-[110px] items-center justify-center whitespace-nowrap rounded-lg border border-[var(--border)] bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:border-slate-300 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2"
                  >
                    Contact us
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
