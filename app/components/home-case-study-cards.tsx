import Link from "next/link";
import { ArrowRight } from "lucide-react";

const cases = [
  {
    href: "/case-studies/cluster-cost",
    image: "/assets/images/home__product-grid__card-image.webp",
    alt: "Platform engineer reviewing cluster cost dashboards at a multi-monitor terminal",
    title: "Cluster cost optimization case study",
    summary:
      "A platform team mapped every namespace to an owner and cut idle compute spend across three production clusters.",
  },
  {
    href: "/case-studies/autoscaling",
    image: "/assets/images/home__product-grid__card-image-2.webp",
    alt: "Hands on a laptop configuring workload autoscaling",
    title: "Dynamic autoscaling case study",
    summary:
      "Predictive scaling policies absorbed traffic spikes without over-provisioning, keeping latency flat and bills lower.",
  },
  {
    href: "/case-studies/gpu-efficiency",
    image: "/assets/images/home__product-grid__card-image-3.webp",
    alt: "Macro view of a GPU die for GPU efficiency case study",
    title: "GPU efficiency case study",
    summary:
      "Smarter scheduling and spot orchestration squeezed more training throughput out of the same GPU capacity.",
  },
];

export default function HomeCaseStudyCards() {
  return (
    <section
      id="case-studies"
      aria-labelledby="case-studies-heading"
      className="bg-surface py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
            In production
          </p>
          <h2
            id="case-studies-heading"
            className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight text-slate-900"
          >
            How teams run leaner clusters
          </h2>
          <p className="mt-4 text-sm text-slate-600">
            Platform engineering teams using CadenceOps to cut waste, autoscale
            confidently, and squeeze more from GPU capacity.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {cases.map((item) => (
            <article
              key={item.href}
              className="group relative overflow-hidden rounded-xl border border-slate-200 bg-white"
            >
              <Link
                href={item.href}
                className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
                aria-label={item.title}
              >
                <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold tracking-tight text-slate-900 line-clamp-2 text-balance">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600">{item.summary}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-blue-700">
                    Read the case study
                    <ArrowRight
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-10">
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
          >
            Browse all case studies
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
