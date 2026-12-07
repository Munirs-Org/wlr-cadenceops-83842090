import Link from "next/link";
import { ArrowRight } from "lucide-react";

const teasers = [
  {
    question: "What access do you need?",
    answer:
      "Read-only access to your cluster metrics and cloud billing exports is enough for a full audit. No code changes, no production risk.",
  },
  {
    question: "How do you handle data privacy?",
    answer:
      "Your data stays in your environment. We process metrics in place and never store workload payloads or customer records.",
  },
  {
    question: "Is there a trial period?",
    answer:
      "Yes. Every engagement starts with a free cluster audit, and pilot plans run long enough to prove savings before you commit.",
  },
];

export default function ContactFaqLinks() {
  return (
    <section
      id="faq-teasers"
      aria-labelledby="faq-teasers-heading"
      className="wlr-bg-editorial-rules bg-white py-20 md:py-28"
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
              className="group relative overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-6 transition-colors hover:border-slate-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-blue-700"
            >
              <h3 className="text-xl font-semibold tracking-tight text-slate-900">
                {item.question}
              </h3>
              <p className="mt-3 text-sm text-slate-600">{item.answer}</p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-blue-700">
                Read the full answer
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                />
              </span>
              <Link
                href="/faq"
                className="absolute inset-0 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
              >
                <span className="sr-only">
                  {item.question} - read the full answer in the FAQ
                </span>
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-10">
          <Link
            href="/faq"
            className="inline-flex items-center gap-2 rounded-lg bg-[var(--color-primary)] px-5 py-3 text-sm font-semibold text-[var(--color-accent-contrast)] transition-colors hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
          >
            Browse the FAQ
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
