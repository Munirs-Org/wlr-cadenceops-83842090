import Link from "next/link";
import { ArrowRight } from "lucide-react";

const teasers = [
  {
    question: "What access do you need?",
    answer:
      "Read-only access to your cluster metrics and cloud billing exports is enough for the free audit. No code changes, no agents in your workloads.",
  },
  {
    question: "How do you handle data privacy?",
    answer:
      "Cost and utilization data is processed in isolation per tenant, never shared, and deleted on request. We never touch application payloads.",
  },
  {
    question: "Is there a trial period?",
    answer:
      "Yes. Every plan starts with a free cluster audit and a trial window so you can see realized savings before committing to a subscription.",
  },
];

export default function ContactFaqLinks() {
  return (
    <section
      id="faq-teasers"
      aria-labelledby="faq-teasers-heading"
      className="wlr-bg-editorial-rules w-full bg-white py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
          Before you write
        </p>
        <h2
          id="faq-teasers-heading"
          className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl"
        >
          Common questions
        </h2>
        <p className="mt-3 max-w-xl text-base text-slate-600">
          Quick answers on access, privacy, and trials.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          {teasers.map((item) => (
            <article
              key={item.question}
              className="relative overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-6 transition-colors hover:border-slate-300"
            >
              <Link
                href="/faq"
                className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-inset"
                aria-label={`Read more about: ${item.question}`}
              >
                <span className="sr-only">{item.question}</span>
              </Link>
              <h3 className="text-xl font-semibold tracking-tight text-slate-900">
                {item.question}
              </h3>
              <p className="mt-3 text-sm text-slate-600">{item.answer}</p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 transition-transform group-hover:translate-x-1">
                View the answer
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </article>
          ))}
        </div>

        <div className="mt-10">
          <Link
            href="/faq"
            className="inline-flex items-center gap-2 rounded-md bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
          >
            Browse the FAQ
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
