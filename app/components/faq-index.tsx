import Link from "next/link";

const categories = [
  { label: "Cost Visibility", href: "#cost-visibility" },
  { label: "Rightsizing", href: "#rightsizing" },
  { label: "GPU/Spot", href: "#gpu-spot" },
  { label: "Governance", href: "#governance" },
  { label: "Technical Specs", href: "#technical-specs" },
];

export default function FaqIndex() {
  return (
    <section
      id="faq-index"
      aria-labelledby="faq-index-heading"
      className="wlr-bg-editorial-rules bg-white py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
            Browse by topic
          </p>
          <h2
            id="faq-index-heading"
            className="mt-3 text-3xl md:text-5xl font-semibold tracking-tight text-slate-900"
          >
            Explore Kubernetes FinOps FAQ
          </h2>
          <p className="mt-4 font-mono text-sm md:text-base text-slate-600">
            Cost Visibility | Rightsizing | GPU/Spot | Governance | Technical Specs
          </p>

          <nav aria-label="FAQ categories" className="mt-10">
            <ul className="flex flex-wrap items-center justify-center gap-3 md:gap-4">
              {categories.map((category) => (
                <li key={category.href}>
                  <Link
                    href={category.href}
                    className="inline-flex items-center rounded-md border border-slate-200 bg-slate-50 px-4 py-2 font-mono text-sm text-slate-700 transition-colors hover:border-slate-300 hover:bg-white hover:text-slate-900 hover:underline hover:underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
                  >
                    {category.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </section>
  );
}
