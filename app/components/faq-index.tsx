import Link from "next/link";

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
      className="wlr-bg-editorial-rules bg-[#e2e8f0] py-20 md:py-28 text-[#14161a]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
            Browse by topic
          </p>
          <h2 className="mt-4 text-3xl md:text-5xl font-semibold tracking-tight text-slate-900">
            Explore Kubernetes FinOps FAQ
          </h2>
          <p className="mt-4 font-mono text-sm md:text-base text-slate-600">
            Cost Visibility | Rightsizing | GPU/Spot | Governance | Technical Specs
          </p>

          <nav aria-label="FAQ categories" className="mt-10">
            <ul className="flex flex-wrap items-center justify-center gap-3 md:gap-4">
              {categories.map((c) => (
                <li key={c.href}>
                  <a
                    href={c.href}
                    className="inline-flex items-center rounded-md border border-[#cbd5e1] bg-white px-4 py-2 font-mono text-sm text-slate-700 underline-offset-4 transition-colors hover:text-[#1d4ed8] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#e2e8f0]"
                  >
                    {c.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <p className="mt-8 text-sm text-slate-600">
            Looking for deeper detail? Read the{" "}
            <Link
              href="/blog/how-to-cut-kubernetes-finops-waste"
              className="font-medium text-[#1d4ed8] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#e2e8f0]"
            >
              guide to cutting Kubernetes FinOps waste
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
