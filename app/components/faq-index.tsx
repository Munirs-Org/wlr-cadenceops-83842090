const categories = [
  { label: "Cost Visibility", href: "#faq-cost-visibility" },
  { label: "Rightsizing", href: "#faq-rightsizing" },
  { label: "GPU/Spot", href: "#faq-gpu-spot" },
  { label: "Governance", href: "#faq-governance" },
  { label: "Technical Specs", href: "#faq-technical-specs" },
];

export default function FaqIndex() {
  return (
    <section
      id="faq-faq-index"
      aria-labelledby="faq-index-heading"
      className="wlr-bg-editorial-rules bg-[var(--surface-alt)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
            Browse by topic
          </p>
          <h2
            id="faq-index-heading"
            className="mt-4 text-3xl md:text-5xl font-semibold tracking-tight text-slate-900"
          >
            Explore Kubernetes FinOps FAQ
          </h2>
          <p className="mt-4 font-mono text-sm md:text-base text-slate-600">
            Cost Visibility | Rightsizing | GPU/Spot | Governance | Technical Specs
          </p>

          <nav aria-label="FAQ categories" className="mt-10">
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-5 md:gap-3">
              {categories.map((c) => (
                <li key={c.href} className="min-w-0">
                  <a
                    href={c.href}
                    className="inline-flex max-w-full items-center justify-center rounded-md border border-[var(--border)] bg-white px-4 py-2.5 font-mono text-sm text-slate-700 underline-offset-4 transition-colors hover:text-[var(--primary)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-alt)]"
                  >
                    <span className="truncate">{c.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </section>
  );
}
