import Link from "next/link";

const capabilities = [
  {
    title: "Cost visibility",
    body: "Attribute every dollar of cluster spend to namespaces, workloads, and teams with live allocation reporting.",
  },
  {
    title: "Container rightsizing",
    body: "Continuously tune CPU and memory requests against observed usage so pods stop paying for idle headroom.",
  },
  {
    title: "Workload autoscaling",
    body: "Predictive scaling keeps capacity ahead of demand without over-provisioning nodes for peak traffic.",
  },
  {
    title: "GPU & spot orchestration",
    body: "Schedule GPU jobs and spot fleets with interruption-aware placement to capture the deepest discounts.",
  },
  {
    title: "Spend governance",
    body: "Set budgets, guardrails, and policy alerts so FinOps and platform teams stay aligned on cloud spend.",
  },
];

const faqs = [
  {
    q: "What is the wlr templates/blog collection?",
    a: "It is CadenceOps' published library of Kubernetes FinOps guidance, covering cost allocation, rightsizing, autoscaling, and cloud spend governance for platform engineering teams.",
  },
  {
    q: "Who is this content written for?",
    a: "Platform engineers, SREs, and FinOps practitioners who run Kubernetes in production and need practical, technical answers to cluster cost questions.",
  },
  {
    q: "How often is new material published?",
    a: "New FinOps insights are added regularly, and the weekly newsletter distills the most useful updates for subscribers.",
  },
  {
    q: "How do I get started with CadenceOps?",
    a: "Run the free cluster audit or get in touch with our team. We will review your clusters and show where spend can be reduced first.",
  },
];

export default function WlrTemplatesBlogOverview() {
  return (
    <div className="bg-[#f8fafc] text-[#0f172a]">
      {/* Section 1: Hero */}
      <section className="wlr-bg-dots relative overflow-hidden border-b border-[#e2e8f0]">
        <div className="mx-auto max-w-6xl px-6 pb-20 pt-32 md:pb-28 md:pt-40">
          <p className="mb-4 text-sm font-medium uppercase tracking-widest text-[#1d4ed8]">
            CadenceOps Insights
          </p>
          <h1 className="max-w-3xl font-[family-name:var(--font-display)] text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
            Wlr Templates/Blog | CadenceOps
          </h1>
          <h2 className="mt-4 max-w-2xl text-xl font-medium text-[#475569] md:text-2xl">
            Wlr Templates/Blog — CadenceOps
          </h2>
          <p className="mt-6 max-w-[65ch] text-lg leading-relaxed text-[#475569]">
            Practical Kubernetes FinOps guidance from the CadenceOps team: cost
            visibility, container rightsizing, workload autoscaling, GPU and spot
            orchestration, and cloud spend governance for platform engineering
            teams running production clusters.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center rounded-lg bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-[#1e40af] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d4ed8]"
            >
              Get in Touch
            </Link>
            <Link
              href="/blog"
              className="inline-flex items-center rounded-lg border border-[#cbd5e1] bg-white px-6 py-3 text-sm font-semibold text-[#0f172a] transition-colors hover:border-[#1d4ed8] hover:text-[#1d4ed8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d4ed8]"
            >
              Read the Blog
            </Link>
          </div>
        </div>
      </section>

      {/* Section 2: Capabilities & Benefits */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="max-w-2xl font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight md:text-4xl">
            Wlr Templates/Blog Capabilities &amp; Benefits
          </h2>
          <p className="mt-4 max-w-[65ch] text-lg text-[#475569]">
            Every article in this collection maps to a capability of the
            CadenceOps platform, so what you read is what the product does.
          </p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((c) => (
              <article
                key={c.title}
                className="rounded-xl border border-[#e2e8f0] bg-white p-6"
              >
                <div
                  aria-hidden="true"
                  className="mb-4 h-2 w-8 rounded-full bg-[#1d4ed8]"
                />
                <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold">
                  {c.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  {c.body}
                </p>
              </article>
            ))}
            <article className="rounded-xl border border-[#0f172a] bg-[#0f172a] p-6 text-white sm:col-span-2 lg:col-span-1">
              <div
                aria-hidden="true"
                className="mb-4 h-2 w-8 rounded-full bg-[#1d4ed8]"
              />
              <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold">
                One control plane
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#cbd5e1]">
                Five capabilities, one platform: every cluster, every dollar,
                accounted for.
              </p>
              <Link
                href="/features"
                className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-white underline-offset-4 hover:underline"
              >
                Explore features
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* Section 3: FAQ */}
      <section className="border-t border-[#e2e8f0] bg-[#f1f5f9] py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="max-w-2xl font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight md:text-4xl">
            Wlr Templates/Blog Frequently Asked Questions
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {faqs.map((f) => (
              <article
                key={f.q}
                className="rounded-xl border border-[#e2e8f0] bg-white p-6"
              >
                <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold">
                  {f.q}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  {f.a}
                </p>
              </article>
            ))}
          </div>
          <div className="mt-12 rounded-xl bg-[#0f172a] p-8 text-white md:p-10">
            <h3 className="font-[family-name:var(--font-display)] text-2xl font-semibold">
              Every cluster, every dollar, accounted for
            </h3>
            <p className="mt-3 max-w-[65ch] text-[#cbd5e1]">
              Run a free cluster audit and see where your Kubernetes spend can
              come down first.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center rounded-lg bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-[#1e40af] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
