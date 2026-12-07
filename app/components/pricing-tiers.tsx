"use client";

import Link from "next/link";
import { Check, Phone } from "lucide-react";

type Tier = {
  name: string;
  price: string;
  cadence: string;
  nodes: string;
  features: string[];
  popular?: boolean;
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

function openQuote(service: string) {
  window.dispatchEvent(
    new CustomEvent("wlr:open-quote", {
      detail: { service, mode: "quote" },
    })
  );
}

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
            Each tier includes automated cost visibility, container
            rightsizing, and workload autoscaling across EKS, GKE, and AKS.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-6xl grid-cols-1 gap-6 md:mt-16 md:grid-cols-3 md:gap-8">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`group relative flex flex-col overflow-hidden rounded-xl border bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg focus-within:ring-2 focus-within:ring-slate-900 md:p-8 ${
                tier.popular
                  ? "ring-2 ring-slate-900 border-transparent"
                  : "border-border"
              }`}
            >
              <div className="min-w-0">
                {tier.popular && (
                  <span className="mb-1.5 inline-flex max-w-full items-center truncate rounded-full bg-slate-900 px-3 py-1 text-xs font-medium uppercase tracking-widest text-white">
                    Most popular
                  </span>
                )}
                <h3 className="text-lg font-semibold tracking-tight text-slate-900">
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
                <ul className="mt-6 space-y-3">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <Check
                        aria-hidden="true"
                        className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                      />
                      <span className="text-sm text-slate-600">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative z-10 mt-8 flex flex-wrap gap-2 pt-2">
                <button
                  type="button"
                  data-open-quote={`${tier.name} plan`}
                  data-quote-mode="quote"
                  onClick={() => openQuote(`${tier.name} plan`)}
                  className="flex-1 min-w-[110px] whitespace-nowrap shrink-0 rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2"
                >
                  Get started
                </button>
                <a
                  href="tel:+14155550194"
                  aria-label="Call CadenceOps at +1 (415) 555-0194"
                  className="inline-flex min-w-[110px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md border border-border bg-background px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2"
                >
                  <Phone aria-hidden="true" className="h-4 w-4" />
                  Call us
                </a>
              </div>

              <Link
                href="/contact"
                aria-label={`Learn more about the ${tier.name} plan`}
                className="after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
