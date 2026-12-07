import Link from "next/link";

export default function FaqSupportCta() {
  return (
    <section
      id="faq-support-cta"
      aria-labelledby="faq-support-cta-heading"
      className="wlr-bg-dots w-full bg-[var(--surface-alt)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto grid max-w-2xl grid-cols-1 gap-4 text-center">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
            Still have questions
          </p>
          <h2
            id="faq-support-cta-heading"
            className="text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl"
          >
            Don&apos;t see your technical question answered here?
          </h2>
          <p className="text-base text-slate-600">
            Reach our{" "}
            <Link
              href="/contact"
              className="font-medium text-[var(--primary)] underline-offset-4 hover:text-blue-700 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2"
            >
              engineering team
            </Link>{" "}
            for detailed architecture and integration inquiries.
          </p>
        </div>
      </div>
    </section>
  );
}
