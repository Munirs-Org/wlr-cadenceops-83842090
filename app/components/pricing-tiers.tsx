import Link from "next/link";
import { Check } from "lucide-react";

type Tier = {
  name: string;
  price: string;
  cadence: string;
  summary: string;
  features: string[];
  popular?: boolean;
};

const tiers: Tier[] = [
  {
    name: "Starter",
    price: "$199",
    cadence: "/mo",
    summary: "Core cost visibility for small fleets getting their first FinOps baseline.",
    features: [
      "Up to 50 nodes",
      "Core cost visibility",
      "Container rightsizing",
      "5 saved reports",
    ],
  },
  {
    name: "Growth",
    price: "$499",
    cadence: "/mo",
    summary: "Full orchestration and reporting for scaling platform teams.",
    popular: true,
    features: [
      "Up to 250 nodes",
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
    summary: "Dedicated FinOps partnership for enterprise Kubernetes estates.",
    features: [
      "Unlimited nodes",
      "Dedicated FinOps analyst",
      "Enterprise SLA",
      "Custom reporting integration",
    ],
  },
];

export default function PricingTiers() {
  return (
    <section id="pricing-tiers" className="bg-surface py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-slate-500">
            Browse Kubernetes FinOps &amp; Cloud Spend
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
            Plans for every fleet size
          </h2>
          <p className="mt-4 text-base text-slate-600">
            Each tier includes automated cost visibility, container rightsizing,
            and workload autoscaling across EKS, GKE, and AKS.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-6xl grid-cols-1 gap-6 md:mt-16 md:grid-cols-3 md:gap-8">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`group relative flex flex-col overflow-hidden rounded-xl border bg-white p-8 transition duration-200 hover:-translate-y-0.5 hover:shadow-lg focus-within:ring-2 focus-within:ring-blue-700 focus-within:ring-offset-2 ${
                tier.popular
                  ? "ring-2 ring-slate-900"
                  : "border-slate-200"
              }`}
            >
              <div className="flex min-w-0 flex-col">
                {tier.popular && (
                  <span className="mb-1.5 inline-flex max-w-full items-center self-start rounded-full bg-blue-700 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
                    Most popular
                  </span>
                )}
                <h3 className="text-lg font-semibold text-slate-900">
                  {tier.name}
                </h3>
                <p className="mt-2 flex items-baseline gap-1">
                  <span className="text-4xl font-semibold tabular-nums tracking-tight text-slate-900">
                    {tier.price}
                  </span>
                  <span className="text-sm text-slate-500">{tier.cadence}</span>
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {tier.summary}
                </p>
              </div>

              <ul className="mt-6 flex-1 space-y-3">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <Check
                      aria-hidden="true"
                      className="mt-0.5 h-4 w-4 shrink-0 text-blue-700"
                    />
                    <span className="text-sm text-slate-600">{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <button
                  type="button"
                  data-open-quote={`${tier.name} plan`}
                  data-quote-mode="quote"
                  className="relative z-10 w-full whitespace-nowrap rounded-md bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
                >
                  Get started
                </button>
                <Link
                  href="/contact"
                  className="mt-3 block w-full rounded-md border border-slate-300 bg-white px-5 py-3 text-center text-sm font-semibold text-slate-900 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
                >
                  Talk to us
                </Link>
              </div>

              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
