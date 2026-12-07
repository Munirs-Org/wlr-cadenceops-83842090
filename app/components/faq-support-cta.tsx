import Link from "next/link";

export default function FaqSupportCta() {
  return (
    <section
      id="faq-support-cta"
      aria-labelledby="faq-support-cta-heading"
      className="wlr-bg-dots w-full bg-[var(--surface-alt)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
            Still have questions
          </p>
          <h2
            id="faq-support-cta-heading"
            className="mt-3 text-2xl md:text-3xl font-semibold tracking-tight text-slate-900"
          >
            Don&apos;t see your technical question answered here?
          </h2>
          <p className="mt-4 text-base text-slate-600">
            Reach our engineering team for detailed architecture and
            integration inquiries.{" "}
            <Link
              href="/contact"
              className="font-medium text-blue-700 underline decoration-blue-700/40 underline-offset-4 transition-colors hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
            >
              Contact our technical support team
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
