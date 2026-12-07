import Link from "next/link";

export default function WlrTemplatesBlogOverview() {
  return (
    <section
      id="wlr-templates-blog-overview"
      className="relative w-full overflow-hidden bg-[#f8fafc]"
    >
      {/* wlr-bg-dots: subtle slate dot-matrix fading toward the fold */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(15,23,42,0.07) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
          maskImage:
            "radial-gradient(ellipse 80% 70% at 50% 30%, black 40%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 70% at 50% 30%, black 40%, transparent 100%)",
        }}
      />
      <div className="relative mx-auto flex w-full max-w-6xl flex-col items-start gap-6 px-6 pb-20 pt-32 md:px-8 md:pb-28 md:pt-40">
        <p className="inline-flex items-center rounded-full border border-[#cbd5e1] bg-white px-3 py-1 text-xs font-medium tracking-wide text-[#475569]">
          CadenceOps · Kubernetes FinOps
        </p>
        <h1
          className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-[#0f172a] md:text-5xl"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          Wlr Templates/Blog | CadenceOps
        </h1>
        <h2 className="max-w-2xl text-lg font-medium text-[#1d4ed8] md:text-xl">
          Wlr Templates/Blog — CadenceOps
        </h2>
        <p className="max-w-[65ch] text-base leading-relaxed text-[#475569] md:text-lg">
          Explore wlr templates/blog with CadenceOps. Automated Kubernetes cost
          visibility, container rightsizing, workload autoscaling, GPU and spot
          instance orchestration, and FinOps cloud spend governance for platform
          engineering teams, delivered with verified quality standards.
        </p>
        <div className="flex flex-wrap items-center gap-4 pt-2">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center whitespace-nowrap rounded-lg bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-[#1e40af] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d4ed8]"
          >
            Get in Touch
          </Link>
          <Link
            href="/features"
            className="inline-flex items-center justify-center whitespace-nowrap rounded-lg border border-[#cbd5e1] bg-white px-6 py-3 text-sm font-semibold text-[#0f172a] transition-colors hover:border-[#1d4ed8] hover:text-[#1d4ed8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d4ed8]"
          >
            Explore the Platform
          </Link>
        </div>
      </div>
    </section>
  );
}
