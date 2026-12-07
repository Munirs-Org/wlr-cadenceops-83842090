const pillars = [
  {
    index: "01",
    title: "Visibility",
    body: "Every namespace, workload, and GPU hour mapped to a dollar figure your team can act on.",
  },
  {
    index: "02",
    title: "Automation",
    body: "Continuous rightsizing and workload autoscaling that adjusts to real traffic, not static requests.",
  },
  {
    index: "03",
    title: "Governance",
    body: "FinOps policies and spot orchestration guardrails that keep cloud spend accountable.",
  },
];

export default function AboutBentoPillars() {
  return (
    <section
      id="about-pillars"
      aria-labelledby="about-pillars-heading"
      className="wlr-bg-grid bg-[var(--surface-alt)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <p className="mb-3 text-xs font-mono uppercase tracking-[0.2em] text-slate-500">
          How We Work
        </p>
        <h2
          id="about-pillars-heading"
          className="mb-12 text-3xl md:text-4xl font-semibold tracking-tight text-slate-900"
        >
          Three principles behind the platform
        </h2>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8 md:divide-x md:divide-slate-200">
          {pillars.map((pillar) => (
            <article key={pillar.index} className="min-w-0 md:px-8 first:md:pl-0 last:md:pr-0">
              <p
                aria-hidden="true"
                className="mb-4 font-mono text-sm tabular-nums text-blue-600"
              >
                {pillar.index}
              </p>
              <h3 className="mb-3 text-xl font-semibold tracking-tight text-slate-900">
                {pillar.title}
              </h3>
              <p className="text-base leading-relaxed text-slate-600">
                {pillar.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
