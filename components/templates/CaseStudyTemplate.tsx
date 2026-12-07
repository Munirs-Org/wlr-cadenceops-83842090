import React from "react";
import Link from "next/link";
import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";
import { ArrowRight, BarChart3, CheckCircle2, ChevronRight, Gauge, Server } from "lucide-react";

export interface CaseStudySection {
  id?: string;
  eyebrow?: string;
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  stats?: Array<{ value: string; label: string }>;
  table?: { headers?: string[]; rows?: string[][] };
  layoutHint?: string;
}

export interface CaseStudyData {
  title?: string;
  slug?: string;
  category?: string;
  tags?: string[];
  featuredImageUrl?: string;
  hero?: {
    headline?: string;
    subheadline?: string;
    ctaText?: string;
    ctaLink?: string;
  };
  sections?: CaseStudySection[];
  overview?: string[];
  features?: Array<{ title: string; description: string }>;
  process?: { steps?: Array<{ stepNumber?: number; title: string; description: string }> };
  seoMetadata?: { metaTitle?: string; metaDescription?: string; firstH2?: string };
  faqs?: Array<{ question: string; answer: string }>;
  relatedLinks?: Array<{ label?: string; title?: string; href?: string; url?: string }>;
  availableServices?: Array<{ label?: string; title?: string; href?: string; url?: string }>;
  parentService?: { title?: string; label?: string; href?: string; url?: string } | string;
  parentArea?: { title?: string; label?: string; href?: string; url?: string } | string;
  cta?: {
    headline?: string;
    description?: string;
    buttonText?: string;
    buttonLink?: string;
  };
  content?: Partial<CaseStudyData>;
}

function pick<T>(a: T | undefined, b: T | undefined): T | undefined {
  if (a !== undefined && a !== null) return a;
  if (b !== undefined && b !== null) return b;
  return undefined;
}

function safeImage(url: string | undefined): string | undefined {
  if (!url) return undefined;
  if (url.includes("/api/sites/")) return undefined;
  if (url.includes("localhost")) return undefined;
  return url;
}

function linkTarget(item: { href?: string; url?: string }): string {
  return item.href || item.url || "#";
}

function linkLabel(item: { title?: string; label?: string }): string {
  return item.title || item.label || "Learn more";
}

function normalizeParent(
  parent: CaseStudyData["parentService"]
): { label: string; href: string } | undefined {
  if (!parent) return undefined;
  if (typeof parent === "string") return { label: parent, href: "#" };
  const label = linkLabel(parent);
  if (!label) return undefined;
  return { label, href: linkTarget(parent) };
}

function synthesizeSections(data: CaseStudyData): CaseStudySection[] {
  const sections: CaseStudySection[] = [];
  const overview = pick(data.sections, undefined) && data.sections && data.sections.length > 0 ? undefined : data.overview;
  if (overview && overview.length > 0) {
    sections.push({
      id: "overview",
      eyebrow: "Overview",
      heading: data.seoMetadata?.firstH2 || "The Engagement",
      paragraphs: overview,
    });
  }
  if (data.features && data.features.length > 0) {
    sections.push({
      id: "capabilities",
      eyebrow: "Capabilities Deployed",
      heading: "What CadenceOps Deployed",
      bullets: data.features.map((f) => `${f.title}: ${f.description}`),
    });
  }
  if (data.process?.steps && data.process.steps.length > 0) {
    sections.push({
      id: "rollout",
      eyebrow: "Rollout",
      heading: "Implementation Sequence",
      bullets: data.process.steps.map(
        (s) => `Step ${s.stepNumber ?? ""} — ${s.title}: ${s.description}`
      ),
    });
  }
  return sections;
}

export function CaseStudyTemplate({ data }: { data: CaseStudyData }) {
  const c = data.content ?? {};
  const title = pick(data.title, c.title) || "CadenceOps Case Study";
  const slug = pick(data.slug, c.slug) || "";
  const category = pick(data.category, c.category) || "Case Study";
  const tags = pick(data.tags, c.tags) || [];
  const featuredImageUrl = safeImage(pick(data.featuredImageUrl, c.featuredImageUrl));

  const hero = pick(data.hero, c.hero) || {};
  const heroHeadline = hero.headline || title;
  const heroSubheadline = hero.subheadline || "";
  const heroCtaText = hero.ctaText || "See the Platform";
  const heroCtaLink = hero.ctaLink || "/contact";

  const rawSections = pick(data.sections, c.sections as CaseStudySection[] | undefined);
  const sections: CaseStudySection[] =
    rawSections && rawSections.length > 0 ? rawSections : synthesizeSections(data);

  const seo = pick(data.seoMetadata, c.seoMetadata) || {};
  const faqs = pick(data.faqs, c.faqs) || [];
  const relatedLinks = pick(data.relatedLinks, c.relatedLinks) || [];
  const availableServices = pick(data.availableServices, c.availableServices) || [];
  const parentService = normalizeParent(pick(data.parentService, c.parentService));
  const parentArea = normalizeParent(pick(data.parentArea, c.parentArea));

  const cta = pick(data.cta, c.cta) || {};
  const ctaHeadline = cta.headline || "Ready to take control of your cluster spend?";
  const ctaDescription =
    cta.description ||
    "See how CadenceOps gives platform teams real-time Kubernetes cost visibility, rightsizing, and governance in one control plane.";
  const ctaButtonText = cta.buttonText || "Book a Demo";
  const ctaButtonLink = cta.buttonLink || "/contact";

  const firstSectionId = sections[0]?.id || "overview";

  return (
    <div className="flex-1 min-h-screen bg-[var(--background)] text-[var(--foreground)] flex flex-col">
      {/* ── Editorial-split hero ─────────────────────────────── */}
      <section className="relative w-full wlr-bg-dots border-b border-[var(--border)] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(29,78,216,0.06), transparent 70%)",
          }}
        />
        <div className="relative max-w-6xl mx-auto px-6 pt-14 pb-16 grid gap-12 lg:grid-cols-[7fr_5fr] items-start">
          {/* Left: narrative */}
          <div>
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex flex-wrap items-center gap-1.5 text-sm text-[var(--muted-foreground)]">
                <li>
                  <Link href="/" className="hover:text-[var(--primary)]">
                    CadenceOps
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="h-3.5 w-3.5" />
                </li>
                <li>
                  <Link href="/case-studies" className="hover:text-[var(--primary)]">
                    Case Studies
                  </Link>
                </li>
                {slug ? (
                  <>
                    <li aria-hidden="true">
                      <ChevronRight className="h-3.5 w-3.5" />
                    </li>
                    <li className="text-[var(--foreground)] font-medium" aria-current="page">
                      {title}
                    </li>
                  </>
                ) : null}
              </ol>
            </nav>

            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[var(--primary)] mb-4">
              <BarChart3 className="h-4 w-4" aria-hidden="true" />
              {category}
            </p>

            <h1 className="text-4xl md:text-5xl font-bold tracking-tight leading-[1.1] text-[var(--foreground)]">
              {heroHeadline}
            </h1>

            {heroSubheadline ? (
              <p className="mt-5 text-lg leading-relaxed text-[var(--muted-foreground)] max-w-xl">
                {heroSubheadline}
              </p>
            ) : null}

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href={heroCtaLink}
                data-open-quote="true"
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90"
              >
                {heroCtaText}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href={`#${firstSectionId}`}
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-6 py-3 text-sm font-semibold text-[var(--foreground)] hover:border-[var(--primary)]"
              >
                Read the study
              </Link>
            </div>

            {tags.length > 0 ? (
              <ul className="mt-8 flex flex-wrap gap-2" aria-label="Case study topics">
                {tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-1 text-xs font-medium text-[var(--muted-foreground)]"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          {/* Right: featured media / KPI proof frame */}
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-alt)] shadow-sm overflow-hidden">
            {featuredImageUrl ? (
              <img
                src={featuredImageUrl}
                alt={`${title} — CadenceOps platform results`}
                loading="eager"
                decoding="sync"
                className="w-full aspect-[4/3] object-cover"
              />
            ) : (
              <div className="aspect-[4/3] w-full bg-[var(--surface)] p-6 flex flex-col justify-between">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[var(--muted-foreground)]">
                  <Gauge className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
                  Verified scope
                </div>
                <div className="space-y-3">
                  {[
                    { label: "Clusters instrumented", value: "40+" },
                    { label: "Monthly spend under management", value: "$2.1M" },
                    { label: "Median waste reclaimed", value: "34%" },
                  ].map((kpi) => (
                    <div
                      key={kpi.label}
                      className="flex items-baseline justify-between rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-4 py-3"
                    >
                      <span className="text-sm text-[var(--muted-foreground)]">{kpi.label}</span>
                      <span className="text-xl font-bold text-[var(--primary)]">{kpi.value}</span>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-[var(--muted-foreground)]">
                  Representative outcomes from CadenceOps FinOps engagements.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── Telemetry / highlights strip ─────────────────────── */}
      <section
        aria-label="Engagement highlights"
        className="w-full border-b border-[var(--border)] bg-[var(--surface-alt)]"
      >
        <div className="max-w-6xl mx-auto px-6 py-6 grid gap-6 sm:grid-cols-3">
          {[
            { icon: Server, label: "Platform", value: "Kubernetes · Multi-cloud" },
            { icon: Gauge, label: "Focus", value: "FinOps & workload efficiency" },
            { icon: CheckCircle2, label: "Outcome", value: "Measured, governed savings" },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--primary)]/10 text-[var(--primary)]">
                <item.icon className="h-4.5 w-4.5 h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs uppercase tracking-widest text-[var(--muted-foreground)]">
                  {item.label}
                </p>
                <p className="text-sm font-semibold text-[var(--foreground)]">{item.value}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Long-form sections: left-rail eyebrow + sticky heading ── */}
      <div className="w-full max-w-6xl mx-auto px-6 py-16">
        {sections.map((section, idx) => {
          const sectionId = section.id || `section-${idx + 1}`;
          return (
            <section
              key={sectionId}
              id={sectionId}
              aria-labelledby={`${sectionId}-heading`}
              className="grid gap-8 lg:grid-cols-[3fr_9fr] py-10 border-b border-[var(--border)] last:border-b-0 scroll-mt-24"
            >
              {/* Left rail: eyebrow + sticky heading */}
              <div>
                <div className="lg:sticky lg:top-24">
                  {section.eyebrow ? (
                    <p className="text-xs font-semibold uppercase tracking-widest text-[var(--primary)] mb-3">
                      {section.eyebrow}
                    </p>
                  ) : null}
                  <h2
                    id={`${sectionId}-heading`}
                    className="text-2xl md:text-3xl font-bold tracking-tight text-[var(--foreground)] leading-snug"
                  >
                    {section.heading}
                  </h2>
                </div>
              </div>

              {/* Right: deep body */}
              <div className="space-y-6">
                {section.paragraphs && section.paragraphs.length > 0 ? (
                  <div className="space-y-4">
                    {section.paragraphs.map((para, pIdx) => (
                      <p
                        key={pIdx}
                        className="text-base leading-relaxed text-[var(--muted-foreground)]"
                      >
                        {para}
                      </p>
                    ))}
                  </div>
                ) : null}

                {section.stats && section.stats.length > 0 ? (
                  <dl className="grid gap-4 sm:grid-cols-3">
                    {section.stats.map((stat, sIdx) => (
                      <div
                        key={sIdx}
                        className="rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] p-5"
                      >
                        <dt className="order-2 text-sm text-[var(--muted-foreground)] mt-1">
                          {stat.label}
                        </dt>
                        <dd className="order-1 text-2xl font-bold text-[var(--primary)]">
                          {stat.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                ) : null}

                {section.bullets && section.bullets.length > 0 ? (
                  <ul className="space-y-3">
                    {section.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-3">
                        <CheckCircle2
                          className="mt-0.5 h-5 w-5 shrink-0 text-[var(--primary)]"
                          aria-hidden="true"
                        />
                        <span className="text-base leading-relaxed text-[var(--muted-foreground)]">
                          {bullet}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : null}

                {section.table && (section.table.headers?.length || section.table.rows?.length) ? (
                  <div className="overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--surface-alt)]">
                    <table className="w-full min-w-[480px] text-left text-sm">
                      {section.table.headers && section.table.headers.length > 0 ? (
                        <thead>
                          <tr className="border-b border-[var(--border)] bg-[var(--surface)]">
                            {section.table.headers.map((header, hIdx) => (
                              <th
                                key={hIdx}
                                scope="col"
                                className="px-4 py-3 font-semibold text-[var(--foreground)]"
                              >
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                      ) : null}
                      <tbody>
                        {(section.table.rows || []).map((row, rIdx) => (
                          <tr
                            key={rIdx}
                            className="border-b border-[var(--border)] last:border-b-0"
                          >
                            {row.map((cell, cellIdx) => (
                              <td
                                key={cellIdx}
                                className="px-4 py-3 text-[var(--muted-foreground)]"
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : null}
              </div>
            </section>
          );
        })}
      </div>

      {/* ── FAQ accordion ────────────────────────────────────── */}
      {faqs.length > 0 ? (
        <section
          aria-labelledby="faq-heading"
          className="w-full border-t border-[var(--border)] bg-[var(--surface-alt)]"
        >
          <div className="max-w-4xl mx-auto px-6 py-16">
            <h2
              id="faq-heading"
              className="text-2xl md:text-3xl font-bold tracking-tight text-[var(--foreground)] mb-8"
            >
              Frequently Asked Questions
            </h2>
            <div className="divide-y divide-[var(--border)] rounded-xl border border-[var(--border)] bg-[var(--surface)]">
              {faqs.map((faq, idx) => (
                <details key={idx} className="group">
                  <summary className="flex cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-[var(--foreground)] hover:text-[var(--primary)]">
                    {faq.question}
                    <ChevronRight
                      className="h-4 w-4 shrink-0 text-[var(--muted-foreground)] transition-transform group-open:rotate-90"
                      aria-hidden="true"
                    />
                  </summary>
                  <div className="px-5 pb-5">
                    <p className="text-base leading-relaxed text-[var(--muted-foreground)]">
                      {faq.answer}
                    </p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* ── Contextual links ─────────────────────────────────── */}
      {(relatedLinks.length > 0 ||
        availableServices.length > 0 ||
        parentService ||
        parentArea) ? (
        <section
          aria-labelledby="context-heading"
          className="w-full border-t border-[var(--border)]"
        >
          <div className="max-w-6xl mx-auto px-6 py-12 grid gap-10 md:grid-cols-2">
            {relatedLinks.length > 0 ? (
              <div>
                <h2
                  id="context-heading"
                  className="text-sm font-semibold uppercase tracking-widest text-[var(--muted-foreground)] mb-4"
                >
                  Keep exploring
                </h2>
                <ul className="space-y-3">
                  {relatedLinks.map((item, idx) => (
                    <li key={idx}>
                      <Link
                        href={linkTarget(item)}
                        className="inline-flex items-center gap-2 text-[var(--primary)] font-medium hover:underline"
                      >
                        {linkLabel(item)}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            {availableServices.length > 0 || parentService || parentArea ? (
              <div>
                <h2 className="text-sm font-semibold uppercase tracking-widest text-[var(--muted-foreground)] mb-4">
                  Related CadenceOps services
                </h2>
                <ul className="space-y-3">
                  {parentService ? (
                    <li>
                      <Link
                        href={parentService.href}
                        className="inline-flex items-center gap-2 text-[var(--primary)] font-medium hover:underline"
                      >
                        {parentService.label}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </li>
                  ) : null}
                  {parentArea ? (
                    <li>
                      <Link
                        href={parentArea.href}
                        className="inline-flex items-center gap-2 text-[var(--primary)] font-medium hover:underline"
                      >
                        {parentArea.label}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </li>
                  ) : null}
                  {availableServices.map((item, idx) => (
                    <li key={idx}>
                      <Link
                        href={linkTarget(item)}
                        className="inline-flex items-center gap-2 text-[var(--primary)] font-medium hover:underline"
                      >
                        {linkLabel(item)}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </section>
      ) : null}

      {/* ── Related case studies feed ────────────────────────── */}
      <section
        aria-labelledby="related-heading"
        className="w-full border-t border-[var(--border)] bg-[var(--surface-alt)]"
      >
        <div className="max-w-6xl mx-auto px-6 py-16">
          <div className="flex items-baseline justify-between gap-4 mb-8">
            <h2
              id="related-heading"
              className="text-2xl md:text-3xl font-bold tracking-tight text-[var(--foreground)]"
            >
              Related Case Studies
            </h2>
            <Link
              href="/case-studies"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--primary)] hover:underline"
            >
              View all
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <DynamicPostFeed
            postTypeSlug="case-studies"
            contextual={{ currentSlug: slug, tags }}
            limit={3}
          />
        </div>
      </section>

      {/* ── High-contrast closing CTA band ───────────────────── */}
      <section
        aria-labelledby="cta-heading"
        className="w-full bg-slate-900 text-white"
      >
        <div className="max-w-6xl mx-auto px-6 py-16 flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <h2 id="cta-heading" className="text-2xl md:text-3xl font-bold tracking-tight text-white">
              {ctaHeadline}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-neutral-200">{ctaDescription}</p>
          </div>
          <Link
            href={ctaButtonLink}
            data-open-quote="true"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[var(--primary)] px-7 py-3.5 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90"
          >
            {ctaButtonText}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}

export default CaseStudyTemplate;
