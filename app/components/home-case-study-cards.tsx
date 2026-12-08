import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const cases = [
  {
    href: "/case-studies/cluster-cost",
    image: "/assets/images/home__product-grid__card-image.webp",
    alt: "Platform engineer reviewing cluster cost dashboards at a multi-monitor terminal",
    title: "Cluster cost optimization",
    summary:
      "A platform team mapped every namespace to a cost owner and cut idle spend across three clusters.",
  },
  {
    href: "/case-studies/autoscaling",
    image: "/assets/images/home__product-grid__card-image-2.webp",
    alt: "Hands on a laptop configuring workload autoscaling",
    title: "Dynamic autoscaling",
    summary:
      "Predictive scaling policies absorbed traffic spikes without over-provisioning overnight capacity.",
  },
  {
    href: "/case-studies/gpu-efficiency",
    image: "/assets/images/home__product-grid__card-image-3.webp",
    alt: "Macro view of a GPU die for GPU efficiency case study",
    title: "GPU efficiency",
    summary:
      "Smarter scheduling raised GPU utilization and squeezed more training throughput from the same fleet.",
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

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {cases.map((item) => (
            <Card
              key={item.href}
              className="group relative overflow-hidden rounded-xl border border-slate-200 bg-white transition-shadow duration-200 hover:shadow-md focus-within:ring-2 focus-within:ring-blue-700 focus-within:ring-offset-2"
            >
              <CardContent className="p-0">
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold tracking-tight text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600">{item.summary}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-blue-700">
                    Read case study
                    <ArrowRight
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  </span>
                </div>
              </CardContent>
              <Link
                href={item.href}
                className="absolute inset-0 z-10 rounded-xl"
                aria-label={`Read the ${item.title} case study`}
              >
                <span className="sr-only">{item.title}</span>
              </Link>
            </Card>
          ))}
        </div>

        <div className="mt-10">
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
          >
            Browse all case studies
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
