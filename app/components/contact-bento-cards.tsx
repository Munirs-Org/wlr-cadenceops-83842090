import Link from "next/link";

type Card = {
  tags: string[];
  title: string;
  body: string;
  points: string[];
  href: string;
  linkLabel: string;
  quoteLabel: string;
  quoteMode: "demo" | "quote";
};

const cards: Card[] = [
  {
    tags: ["demo", "autoscaling", "gpu & spot"],
    title: "Book a technical architecture demo",
    body: "A working session on autoscaling, GPU and spot orchestration with your platform team, mapped to your real workload shapes.",
    points: [
      "Live walkthrough on autoscaling and rightsizing",
      "GPU and spot fleet orchestration review",
      "Q&A with a CadenceOps platform engineer",
    ],
    href: "/case-studies",
    linkLabel: "See what teams run",
    quoteLabel: "Book a technical architecture demo",
    quoteMode: "demo",
  },
  {
    tags: ["audit", "eks", "gke", "aks"],
    title: "Request a free cluster audit",
    body: "A read-only cost and rightsizing analysis of your EKS, GKE, or AKS estate, delivered with a prioritized savings breakdown.",
    points: [
      "Read-only access, no agents to install",
      "Per-cluster cost and utilization breakdown",
      "Prioritized rightsizing recommendations",
    ],
    href: "/pricing",
    linkLabel: "Compare plans",
    quoteLabel: "Request a free cluster audit",
    quoteMode: "quote",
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

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
          {cards.map((card) => (
            <article
              key={card.title}
              className="group relative flex min-w-0 flex-col overflow-hidden rounded-xl border border-[var(--color-border)] bg-white p-8 transition-transform duration-200 hover:-translate-y-0.5 hover:border-slate-300 focus-within:ring-2 focus-within:ring-[var(--color-primary)] focus-within:ring-inset"
            >
              <div className="mb-1.5 flex flex-wrap min-w-0 gap-2">
                {card.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex max-w-full items-center truncate rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-slate-500"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <h3 className="line-clamp-2 text-balance text-xl font-semibold tracking-tight text-slate-900">
                {card.title}
              </h3>
              <p className="mt-3 text-base text-slate-600">{card.body}</p>
              <ul className="mt-5 space-y-2.5">
                {card.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-slate-600">
                    <span
                      aria-hidden="true"
                      className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-primary)]"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  data-open-quote={card.title}
                  data-quote-mode={card.quoteMode}
                  className="relative z-10 whitespace-nowrap shrink-0 rounded-lg bg-[var(--color-primary)] px-5 py-2.5 text-sm font-medium text-[var(--color-accent-contrast)] transition-colors hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2"
                >
                  {card.quoteLabel}
                </button>
                <Link
                  href={card.href}
                  className="relative z-10 whitespace-nowrap shrink-0 text-sm font-medium text-[var(--color-primary)] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 rounded"
                >
                  {card.linkLabel}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
