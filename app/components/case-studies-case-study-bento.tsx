import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";

type CardDef = {
  title: string;
  badge: string;
  metricLabel: string;
  metricValue: string;
  href: string;
  image: string;
  alt: string;
  featured?: boolean;
};

const cards: CardDef[] = [
  {
    title: "FinOps governance across a multi-cloud estate",
    badge: "FinOps Guardrails",
    metricLabel: "Monthly spend variance",
    metricValue: "Down 31%",
    href: "/case-studies/finops-guardrails",
    image: "/assets/images/platform__features-5__product.webp",
    alt: "Two engineers reviewing cloud budget reports together",
    featured: true,
  },
  {
    title: "EKS cluster cost visibility at scale",
    badge: "Cluster Cost",
    metricLabel: "Idle capacity reclaimed",
    metricValue: "Down 24%",
    href: "/case-studies/cluster-cost",
    image: "/assets/images/home__product-grid__card-image.webp",
    alt: "Engineer reviewing EKS cost dashboards at multi-monitor workstation",
  },
  {
    title: "GKE autoscaling tuned to real demand",
    badge: "Autoscaling",
    metricLabel: "Node hours per week",
    metricValue: "Down 38%",
    href: "/case-studies/autoscaling",
    image: "/assets/images/home__product-grid__card-image-2.webp",
    alt: "Hands typing on laptop while tuning GKE autoscaling policies",
  },
  {
    title: "GPU fleet efficiency for ML training",
    badge: "GPU Efficiency",
    metricLabel: "GPU utilization",
    metricValue: "Up 2.1x",
    href: "/case-studies/gpu-efficiency",
    image: "/assets/images/home__product-grid__card-image-3.webp",
    alt: "Macro shot of GPU die on circuit board",
  },
];

function CaseCard({ card }: { card: CardDef }) {
  return (
    <Link
      href={card.href}
      className={`group relative flex flex-col overflow-hidden rounded-xl border border-[#e2e8f0] bg-white transition-shadow duration-200 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 ${
        card.featured ? "lg:col-span-7 lg:row-span-2" : "lg:col-span-5"
      }`}
    >
      <div className="relative overflow-hidden">
        <img
          src={card.image}
          alt={card.alt}
          loading="eager"
          decoding="sync"
          className={`w-full object-cover transition-transform duration-200 group-hover:scale-[1.02] ${
            card.featured ? "h-56 md:h-72" : "h-44 md:h-52"
          }`}
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-3 p-6">
        <div className="flex flex-wrap gap-2">
          <span className="inline-flex max-w-full items-center rounded-full border border-[#e2e8f0] bg-[#f1f5f9] px-3 py-1 text-xs font-medium text-slate-700">
            {card.badge}
          </span>
        </div>
        <h3 className="min-w-0 text-lg font-semibold tracking-tight text-slate-900">
          {card.title}
        </h3>
        <div className="mt-auto flex min-w-0 items-baseline justify-between gap-4 border-t border-[#e2e8f0] pt-4">
          <span className="min-w-0 truncate text-sm text-slate-600">
            {card.metricLabel}
          </span>
          <span className="shrink-0 font-mono text-sm font-semibold tabular-nums text-blue-700">
            {card.metricValue}
          </span>
        </div>
      </div>
    </Link>
  );
}

export default function CaseStudiesCaseStudyBento() {
  return (
    <section
      id="case-study-grid"
      aria-labelledby="case-study-grid-heading"
      className="w-full bg-[#f1f5f9] py-20 text-[#14161a] md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-slate-500">
            Solutions
          </p>
          <h2
            id="case-study-grid-heading"
            className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl"
          >
            Explore Kubernetes FinOps Case Studies
          </h2>
          <p className="mt-4 text-base text-slate-600">
            Four production engagements across EKS, GKE, and AKS with measured
            outcomes.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          {cards.map((card) => (
            <CaseCard key={card.href} card={card} />
          ))}
        </div>

        <div className="mt-12">
          <h3 className="text-xl font-semibold tracking-tight text-slate-900">
            Browse the full case study library
          </h3>
          <p className="mt-2 max-w-2xl text-base text-slate-600">
            Every published engagement, updated as new clusters come under
            governance.
          </p>
          <div className="mt-8">
            <DynamicPostFeed postTypeSlug="case-studies" limit={24} />
          </div>
        </div>

        <div className="mt-12">
          <button
            type="button"
            data-open-quote
            className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-6 py-3 text-sm font-semibold text-white transition-opacity duration-200 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            Request an estimate
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
