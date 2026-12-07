import Link from "next/link";

type Tier = {
  name: string;
  price: string;
  cadence: string;
  nodes: string;
  popular?: boolean;
  features: string[];
};

const tiers: Tier[] = [
  {
    name: "Starter",
    price: "$199",
    cadence: "/mo",
    nodes: "Up to 50 nodes",
    features: [
      "Core cost visibility",
      "Container rightsizing",
      "5 saved reports",
    ],
  },
  {
    name: "Growth",
    price: "$499",
    cadence: "/mo",
    nodes: "Up to 250 nodes",
    popular: true,
    features: [
      "GPU and spot orchestration",
      "Custom dashboards",
      "API access",
      "Priority support",
    ],
  },
  {
    name: "Scale",
    price: "$1,499",
    cadence: "/mo",
    nodes: "Unlimited nodes",
    features: [
      "Dedicated FinOps analyst",
      "Enterprise SLA",
      "Custom reporting integration",
    ],
  },
];

export default function PricingTiers() {
  return (
    <section
      id="pricing-tiers"
      aria-labelledby="pricing-tiers-heading"
      className="bg-surface py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-slate-500">
            Browse Kubernetes FinOps &amp; Cloud Spend
          </p>
          <h2
            id="pricing-tiers-heading"
            className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight text-slate-900"
          >
            Plans for every fleet size
          </h2>
          <p className="mt-4 text-base text-slate-600">
            Each tier includes automated cost visibility, container rightsizing,
            and workload autoscaling across EKS, GKE, and AKS.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-6xl grid-cols-1 gap-6 md:mt-16 md:grid-cols-3 md:gap-8">
          {tiers.map((tier) => (
            <article
              key={tier.name}
              className={`group relative flex flex-col overflow-hidden rounded-xl border bg-white p-8 transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-lg focus-within:ring-2 focus-within:ring-blue-700 ${
                tier.popular ? "ring-2 ring-slate-900" : "border-slate-200"
              }`}
            >
              <div className="flex min-w-0 flex-col">
                {tier.popular && (
                  <span className="mb-1.5 inline-flex max-w-full items-center rounded-full bg-blue-700 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#14161a]">
                    Most popular
                  </span>
                )}
                <h3 className="text-lg font-semibold text-slate-900">
                  {tier.name}
                </h3>
                <p className="mt-3 flex items-baseline gap-1">
                  <span className="text-4xl font-semibold tabular-nums tracking-tight text-slate-900">
                    {tier.price}
                  </span>
                  <span className="text-sm text-slate-500">{tier.cadence}</span>
                </p>
                <p className="mt-1 text-sm font-medium text-slate-600">
                  {tier.nodes}
                </p>
              </div>

              <ul className="mt-6 space-y-3 border-t border-slate-200 pt-6">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-700"
                    />
                    <span className="text-sm text-slate-600">{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  data-open-quote={`${tier.name} plan`}
                  data-quote-mode="quote"
                  className="relative z-10 flex-1 min-w-[110px] whitespace-nowrap rounded-md bg-blue-700 px-5 py-2.5 text-sm font-semibold text-[#14161a] transition-colors hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
                >
                  Get started
                </button>
                <Link
                  href="/contact"
                  className="relative z-10 flex-1 min-w-[110px] whitespace-nowrap rounded-md border border-slate-300 bg-white px-5 py-2.5 text-center text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
                >
                  Talk to us
                </Link>
              </div>

              {/* Stretched link makes the whole card clickable */}
              <Link
                href="/contact"
                aria-label={`Learn more about the ${tier.name} plan`}
                className="after:absolute after:inset-0"
              >
                <span className="sr-only">Learn more about {tier.name}</span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
