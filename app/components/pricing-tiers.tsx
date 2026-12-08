import Link from "next/link";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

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

        <div className="mx-auto mt-14 grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          {tiers.map((tier) => (
            <article
              key={tier.name}
              className={`relative flex flex-col overflow-hidden rounded-xl border bg-white p-8 transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-lg focus-within:ring-2 focus-within:ring-blue-700 ${
                tier.popular ? "ring-2 ring-slate-900" : "border-slate-200"
              }`}
            >
              <div className="flex min-w-0 flex-col">
                {tier.popular && (
                  <Badge
                    variant="secondary"
                    className="mb-1.5 inline-flex max-w-full self-start truncate bg-blue-700 text-white"
                  >
                    Most popular
                  </Badge>
                )}
                <h3 className="text-lg font-semibold tracking-tight text-slate-900">
                  {tier.name}
                </h3>
                <p className="mt-3 flex items-baseline gap-1">
                  <span className="text-4xl font-semibold tracking-tight text-slate-900 tabular-nums">
                    {tier.price}
                  </span>
                  <span className="text-sm text-slate-500">{tier.cadence}</span>
                </p>
                <p className="mt-1 text-sm text-slate-600">{tier.nodes}</p>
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
                <Button
                  type="button"
                  data-open-quote={`CadenceOps ${tier.name} plan`}
                  data-quote-mode="quote"
                  className="w-full whitespace-nowrap rounded-lg bg-blue-700 text-white hover:bg-blue-800 relative z-10"
                >
                  Get started
                </Button>
              </div>

              {/* Whole-card clickable region */}
              <Link
                href="/contact"
                aria-label={`Learn more about the ${tier.name} plan`}
                className="after:absolute after:inset-0 after:rounded-xl"
              />
            </article>
          ))}
        </div>

        <p className="mx-auto mt-10 max-w-2xl text-center text-sm text-slate-500">
          Prefer to talk it through first? Call{" "}
          <a
            href="tel:+14155550194"
            className="font-medium text-blue-700 underline-offset-4 hover:underline"
          >
            +1 (415) 555-0194
          </a>{" "}
          or{" "}
          <Link
            href="/contact"
            className="font-medium text-blue-700 underline-offset-4 hover:underline"
          >
            send us a message
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
