import Link from "next/link";
import { ArrowRight } from "lucide-react";

const teasers = [
  {
    question: "What access do you need?",
    answer:
      "Read-only access to your cluster metrics and cloud billing exports is enough for a full audit. No workload changes happen without your approval.",
  },
  {
    question: "How do you handle data privacy?",
    answer:
      "Cost and utilization data stays within your environment. We never store workload payloads, and all access is scoped, logged, and revocable.",
  },
  {
    question: "Is there a trial period?",
    answer:
      "Yes. Every engagement starts with a free cluster audit so you can see projected savings before committing to anything.",
  },
];

export default function ContactFaqLinks() {
  return (
    <section
      aria-labelledby="contact-faq-teasers-heading"
      className="wlr-bg-editorial-rules bg-white py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
          Before you write
        </p>
        <h2
          id="contact-faq-teasers-heading"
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
                  {item.question} — see the FAQ
                </span>
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-10">
          <Link
            href="/faq"
            className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
          >
            Browse the FAQ
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
