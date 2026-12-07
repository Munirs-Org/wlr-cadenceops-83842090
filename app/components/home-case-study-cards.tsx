import Link from "next/link";
import { ArrowRight } from "lucide-react";

const cases = [
  {
    title: "Cluster cost optimization case study",
    summary:
      "A platform team mapped every namespace to a cost owner and cut idle spend across three clusters.",
    href: "/case-studies/cluster-cost",
    image: "/assets/images/home__product-grid__card-image.webp",
    alt: "Platform engineer reviewing cluster cost dashboards at a multi-monitor terminal",
  },
  {
    title: "Dynamic autoscaling case study",
    summary:
      "Predictive scaling kept peak-hour latency flat while trimming overnight node pools.",
    href: "/case-studies/autoscaling",
    image: "/assets/images/home__product-grid__card-image-2.webp",
    alt: "Hands on a laptop configuring workload autoscaling",
  },
  {
    title: "GPU efficiency case study",
    summary:
      "Smarter GPU scheduling raised utilization on training fleets without slowing delivery.",
    href: "/case-studies/gpu-efficiency",
    image: "/assets/images/home__product-grid__card-image-3.webp",
    alt: "Macro view of a GPU die for GPU efficiency case study",
  },
];

export default function HomeCaseStudyCards() {
  return (
    <section className="w-full bg-surface py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
            In production
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
            How teams run leaner clusters
          </h2>
          <p className="mt-4 text-sm text-slate-600">
            Platform engineering teams using CadenceOps to cut waste, autoscale
            confidently, and squeeze more from GPU capacity.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {cases.map((item) => (
            <article
              key={item.href}
              className="group relative overflow-hidden rounded-xl border border-border bg-background transition-shadow duration-200 hover:shadow-md focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-2"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="eager"
                  decoding="sync"
                  className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                />
              </div>
              <div className="p-5">
                <h3 className="line-clamp-2 text-balance text-base font-semibold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600">{item.summary}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                  Read the case study
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </div>
              <Link
                href={item.href}
                className="after:absolute after:inset-0"
                aria-label={`Read the ${item.title}`}
              >
                <span className="sr-only">{item.title}</span>
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-10">
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            Browse all case studies
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
