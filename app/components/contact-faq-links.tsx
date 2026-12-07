import Link from "next/link";
import { ArrowRight } from "lucide-react";

const teasers = [
  {
    question: "What access do you need?",
    answer:
      "Read-only access to your cluster metrics and cloud billing exports. We never need write access to production workloads.",
  },
  {
    question: "How do you handle data privacy?",
    answer:
      "Cost and usage data is encrypted in transit and at rest, and is never shared with third parties or used to train models.",
  },
  {
    question: "Is there a trial period?",
    answer:
      "Yes. Every engagement starts with a free cluster audit so you can see real savings before committing to a plan.",
  },
];

export default function ContactFaqLinks() {
  return (
    <section
      id="faq-teasers"
      aria-labelledby="faq-teasers-heading"
      className="wlr-bg-editorial-rules bg-[var(--surface-alt,#e2e8f0)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
            Before you write
          </p>
          <h2
            id="faq-teasers-heading"
            className="mt-3 text-3xl font-semibold tracking-tight text-[#0f172a] md:text-4xl"
          >
            Common questions
          </h2>
          <p className="mt-4 text-base text-slate-600">
            Quick answers on access, privacy, and trials.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          {teasers.map((item) => (
            <article
              key={item.question}
              className="group relative overflow-hidden rounded-xl border border-[#cbd5e1] bg-white p-6 transition-shadow duration-200 hover:shadow-sm focus-within:ring-2 focus-within:ring-[#1d4ed8] focus-within:ring-inset"
            >
              <h3 className="line-clamp-2 text-balance text-xl font-semibold tracking-tight text-slate-900">
                {item.question}
              </h3>
              <p className="mt-3 text-sm text-slate-600">{item.answer}</p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#1d4ed8]">
                Read the full answer
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                />
              </span>
              <Link
                href="/faq"
                className="after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-inset"
              >
                <span className="sr-only">
                  {item.question} — view the FAQ
                </span>
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-10">
          <Link
            href="/faq"
            className="relative z-10 inline-flex items-center gap-2 rounded-lg bg-[#1d4ed8] px-5 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-[#1a46c2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] focus-visible:ring-offset-2"
          >
            Browse the FAQ
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
