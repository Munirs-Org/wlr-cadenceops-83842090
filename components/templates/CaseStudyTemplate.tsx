import React from "react";
import Link from "next/link";
import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";
import { ArrowRight, ChevronRight, Gauge, Layers, LineChart, ShieldCheck, Sparkles } from "lucide-react";

export interface CaseStudyData {
  title?: string;
  slug?: string;
  category?: string;
  tags?: string[];
  featuredImageUrl?: string;
  hero?: Record<string, unknown>;
  sections?: CaseStudySection[];
  overview?: string[];
  features?: Array<{ title?: string; description?: string }>;
  process?: { steps?: Array<{ stepNumber?: number; title?: string; description?: string }> };
  faqs?: Array<{ question?: string; answer?: string }>;
  cta?: Record<string, unknown>;
  seoMetadata?: { metaTitle?: string; metaDescription?: string; firstH2?: string };
  relatedLinks?: Array<{ label?: string; href?: string }>;
  availableServices?: Array<{ label?: string; href?: string }>;
  parentService?: { label?: string; href?: string } | string;
  parentArea?: { label?: string; href?: string } | string;
  content?: Record<string, any>;
}

interface CaseStudySection {
  id?: string;
  eyebrow?: string;
  heading?: string;
  paragraphs?: string[];
  bullets?: string[];
  stats?: Array<{ value?: string; label?: string }>;
  table?: { headers?: string[]; rows?: string[][] };
  layoutHint?: string;
}

function safeHref(href?: string): string {
  if (!href || typeof href !== "string") return "/contact";
  if (href.includes("/api/sites/") || href.includes("localhost")) return "/contact";
  return href;
}

function safeImage(src?: string): string | null {
  if (!src || typeof src !== "string") return null;
  if (src.includes("/api/sites/") || src.includes("localhost")) return null;
  return src;
}

function parentLink(parent: { label?: string; href?: string } | string | undefined): { label: string; href: string } | null {
  if (!parent) return null;
  if (typeof parent === "string") return { label: parent, href: "/case-studies" };
  if (!parent.label) return null;
  return { label: parent.label, href: safeHref(parent.href || "/case-studies") };
}

export function CaseStudyTemplate({ data }: { data: CaseStudyData }) {
  const content = ((data as any).content || {}) as Record<string, any>;
  const hero = (data.hero ?? content.hero ?? {}) as Record<string, any>;
  const sections: CaseStudySection[] = Array.isArray(data.sections) && data.sections.length > 0
    ? data.sections
    : Array.isArray(content.sections)
      ? content.sections
      : [];
  const overview: string[] = Array.isArray(data.overview) ? data.overview : Array.isArray(content.overview) ? content.overview : [];
  const features: Array<{ title?: string; description?: string }> = Array.isArray(data.features)
    ? data.features
    : Array.isArray(content.features)
      ? content.features
      : [];
  const processSteps: Array<{ stepNumber?: number; title?: string; description?: string }> =
    content.process && Array.isArray(content.process.steps) ? content.process.steps : [];
  const faqs: Array<{ question?: string; answer?: string }> = Array.isArray(data.faqs)
    ? data.faqs
    : Array.isArray(content.faqs)
      ? content.faqs
      : [];
  const cta = (data.cta ?? content.cta ?? {}) as Record<string, any>;

  const tags: string[] = Array.isArray(data.tags) ? data.tags : [];
  const relatedLinks: Array<{ label?: string; href?: string }> = Array.isArray(data.relatedLinks) ? data.relatedLinks : [];
  const availableServices: Array<{ label?: string; href?: string }> = Array.isArray(data.availableServices) ? data.availableServices : [];
  const parentService = parentLink(data.parentService);
  const parentArea = parentLink(data.parentArea);

  const heroHeadline: string = typeof hero.headline === "string" && hero.headline ? hero.headline : data.title || "CadenceOps Case Study";
  const heroSub: string = typeof hero.subheadline === "string" ? hero.subheadline : "";
  const heroCtaText: string = typeof hero.ctaText === "string" && hero.ctaText ? hero.ctaText : "See the Platform";
  const heroCtaLink: string = safeHref(typeof hero.ctaLink === "string" ? hero.ctaLink : "/contact");
  const featuredImage = safeImage(data.featuredImageUrl);

  // Backward-compatible synthesis for older drafts
  const resolvedSections: CaseStudySection[] =
    sections.length > 0
      ? sections
      : [
          ...(overview.length > 0
            ? [{ id: "overview", eyebrow: "Overview", heading: "The Engagement at a Glance", paragraphs: overview }]
            : []),
          ...(features.length > 0
            ? [
                {
                  id: "capabilities",
                  eyebrow: "Capabilities Deployed",
                  heading: "What CadenceOps Put to Work",
                  bullets: features.map((f) => (f.title ? `${f.title}${f.description ? ` — ${f.description}` : ""}` : "")).filter(Boolean),
                },
              ]
            : []),
          ...(processSteps.length > 0
            ? [
                {
                  id: "rollout",
                  eyebrow: "Rollout",
                  heading: "How the Deployment Unfolded",
                  bullets: processSteps
                    .sort((a, b) => (a.stepNumber ?? 0) - (b.stepNumber ?? 0))
                    .map((s) => (s.title ? `${s.stepNumber ? `Step ${s.stepNumber}: ` : ""}${s.title}${s.description ? ` — ${s.description}` : ""}` : ""))
                    .filter(Boolean),
                },
              ]
            : []),
        ];

  const ctaHeadline: string = typeof cta.headline === "string" && cta.headline ? cta.headline : "Ready to see your real cluster cost per service?";
  const ctaDescription: string = typeof cta.description === "string" ? cta.description : "Book a working session with a CadenceOps FinOps engineer and walk away with a rightsizing plan for your busiest namespaces.";
  const ctaButtonText: string = typeof cta.buttonText === "string" && cta.buttonText ? cta.buttonText : "Book a Demo";
  const ctaButtonLink: string = safeHref(typeof cta.buttonLink === "string" ? cta.buttonLink : "/contact");

  const stripStats: Array<{ value: string; label: string }> = [];
  for (const s of resolvedSections) {
    if (Array.isArray(s.stats)) {
      for (const st of s.stats) {
        if (st && typeof st.value === "string" && typeof st.label === "string") stripStats.push({ value: st.value, label: st.label });
      }
    }
    if (stripStats.length >= 4) break;
  }

  return (
    <div className="flex-1 min-h-screen bg-[var(--background)] text-[var(--foreground)] flex flex-col">
      {/* Breadcrumb / context rail */}
      <div className="w-full border-b border-[var(--border)] bg-[var(--surface-alt)]">
        <div className="mx-auto max-w-6xl px-6 py-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[var(--muted-foreground)]">
          <Link href="/" className="hover:text-[var(--primary)] transition-colors">CadenceOps</Link>
          <ChevronRight className="h-3 w-3" aria-hidden="true" />
          <Link href="/case-studies" className="hover:text-[var(--primary)] transition-colors">Case Studies</Link>
          {parentService && (
            <>
              <ChevronRight className="h-3 w-3" aria-hidden="true" />
              <Link href={parentService.href} className="hover:text-[var(--primary)] transition-colors">{parentService.label}</Link>
            </>
          )}
          {parentArea && (
            <>
              <ChevronRight className="h-3 w-3" aria-hidden="true" />
              <Link href={parentArea.href} className="hover:text-[var(--primary)] transition-colors">{parentArea.label}</Link>
            </>
          )}
          <ChevronRight className="h-3 w-3" aria-hidden="true" />
          <span className="text-[var(--foreground)] font-medium">{data.title || heroHeadline}</span>
        </div>
      </div>

      {/* Editorial-split hero */}
      <section className="wlr-bg-dots relative w-full border-b border-[var(--border)] bg-[var(--surface)]">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-[7fr_5fr] gap-12 lg:gap-16 items-start">
          <div>
            {data.category && (
              <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-1 text-xs font-medium tracking-wide text-[var(--muted-foreground)]">
                <Sparkles className="h-3.5 w-3.5 text-[var(--primary)]" aria-hidden="true" />
                {data.category}
              </p>
            )}
            <h1 className="text-4xl md:text-5xl font-semibold tracking-tight leading-[1.1] text-[var(--foreground)] max-w-2xl">
              {heroHeadline}
            </h1>
            {heroSub && (
              <p className="mt-5 text-lg leading-relaxed text-[var(--muted-foreground)] max-w-xl">{heroSub}</p>
            )}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href={heroCtaLink}
                data-open-quote="true"
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-90"
              >
                {heroCtaText}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/case-studies"
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-6 py-3 text-sm font-semibold text-[var(--foreground)] transition-colors hover:border-[var(--primary)]"
              >
                More case studies
              </Link>
            </div>
            {tags.length > 0 && (
              <ul className="mt-8 flex flex-wrap gap-2">
                {tags.map((tag, i) => (
                  <li key={`${tag}-${i}`} className="rounded-md bg-[var(--surface-alt)] border border-[var(--border)] px-2.5 py-1 text-xs text-[var(--muted-foreground)]">
                    {tag}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Featured media / KPI proof frame */}
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-alt)] p-5 shadow-sm">
            {featuredImage ? (
              <img
                src={featuredImage}
                alt={`${data.title || heroHeadline} — CadenceOps platform results`}
                loading="eager"
                decoding="sync"
                className="w-full rounded-xl border border-[var(--border)] object-cover aspect-[4/3]"
              />
            ) : (
              <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 aspect-[4/3] flex flex-col justify-between">
                <div className="flex items-center gap-2 text-xs font-medium text-[var(--muted-foreground)]">
                  <LineChart className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
                  Spend telemetry snapshot
                </div>
                <div className="space-y-3">
                  {stripStats.slice(0, 3).map((s, i) => (
                    <div key={i} className="flex items-baseline justify-between border-b border-[var(--border)] pb-2 last:border-0">
                      <span className="text-2xl font-semibold text-[var(--primary)]">{s.value}</span>
                      <span className="text-xs text-[var(--muted-foreground)] text-right max-w-[60%]">{s.label}</span>
                    </div>
                  ))}
                  {stripStats.length === 0 && (
                    <>
                      <div className="h-2 w-3/4 rounded bg-[var(--border)]" />
                      <div className="h-2 w-1/2 rounded bg-[var(--border)]" />
                      <div className="h-2 w-2/3 rounded bg-[var(--border)]" />
                    </>
                  )}
                </div>
              </div>
            )}
            <div className="mt-4 grid grid-cols-3 gap-3 text-center">
              <div className="rounded-lg bg-[var(--surface)] border border-[var(--border)] p-3">
                <Gauge className="mx-auto h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
                <p className="mt-1 text-[10px] uppercase tracking-wide text-[var(--muted-foreground)]">Visibility</p>
              </div>
              <div className="rounded-lg bg-[var(--surface)] border border-[var(--border)] p-3">
                <Layers className="mx-auto h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
                <p className="mt-1 text-[10px] uppercase tracking-wide text-[var(--muted-foreground)]">Rightsizing</p>
              </div>
              <div className="rounded-lg bg-[var(--surface)] border border-[var(--border)] p-3">
                <ShieldCheck className="mx-auto h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
                <p className="mt-1 text-[10px] uppercase tracking-wide text-[var(--muted-foreground)]">Guardrails</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Telemetry / highlights strip */}
      {stripStats.length > 0 && (
        <section className="w-full border-b border-[var(--border)] bg-[var(--surface-alt)]">
          <div className="mx-auto max-w-6xl px-6 py-8 grid grid-cols-2 md:grid-cols-4 gap-6">
            {stripStats.slice(0, 4).map((s, i) => (
              <div key={i}>
                <p className="text-3xl font-semibold text-[var(--primary)]">{s.value}</p>
                <p className="mt-1 text-xs leading-snug text-[var(--muted-foreground)]">{s.label}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Long-form body: left-rail eyebrow + sticky heading */}
      <section className="w-full bg-[var(--background)]">
        <div className="mx-auto max-w-6xl px-6 py-16 space-y-20">
          {resolvedSections.map((section, idx) => {
            const heading: string = typeof section.heading === "string" ? section.heading : "";
            const paragraphs: string[] = Array.isArray(section.paragraphs) ? section.paragraphs : [];
            const bullets: string[] = Array.isArray(section.bullets) ? section.bullets : [];
            const stats: Array<{ value?: string; label?: string }> = Array.isArray(section.stats) ? section.stats : [];
            const tableHeaders: string[] = Array.isArray(section.table?.headers) ? section.table!.headers! : [];
            const tableRows: string[][] = Array.isArray(section.table?.rows) ? section.table!.rows! : [];
            const sectionId: string = typeof section.id === "string" && section.id ? section.id : `section-${idx}`;
            if (!heading && paragraphs.length === 0 && bullets.length === 0 && tableRows.length === 0) return null;

            return (
              <article key={sectionId} id={sectionId} className="grid grid-cols-1 lg:grid-cols-[3fr_9fr] gap-8 lg:gap-12">
                <div>
                  <div className="lg:sticky lg:top-24">
                    {section.eyebrow && (
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--primary)]">{section.eyebrow}</p>
                    )}
                    <h2 className="mt-2 text-2xl md:text-3xl font-semibold tracking-tight text-[var(--foreground)] leading-snug">
                      {heading}
                    </h2>
                    <div className="mt-4 h-1 w-12 rounded-full bg-[var(--primary)]" aria-hidden="true" />
                  </div>
                </div>

                <div className="space-y-6">
                  {paragraphs.map((p, i) => (
                    <p key={i} className="text-base leading-relaxed text-[var(--muted-foreground)]">{p}</p>
                  ))}

                  {stats.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {stats.map((st, i) => (
                        <div key={i} className="rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] p-5">
                          <p className="text-2xl font-semibold text-[var(--primary)]">{typeof st.value === "string" ? st.value : ""}</p>
                          <p className="mt-1 text-xs text-[var(--muted-foreground)]">{typeof st.label === "string" ? st.label : ""}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {bullets.length > 0 && (
                    <ul className="space-y-3">
                      {bullets.map((b, i) => (
                        <li key={i} className="flex gap-3 text-base text-[var(--muted-foreground)]">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--primary)]" aria-hidden="true" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {tableRows.length > 0 && (
                    <div className="overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--surface-alt)]">
                      <table className="w-full min-w-[560px] text-left text-sm">
                        {tableHeaders.length > 0 && (
                          <thead>
                            <tr className="border-b border-[var(--border)] bg-[var(--surface)]">
                              {tableHeaders.map((h, i) => (
                                <th key={i} scope="col" className="px-4 py-3 font-semibold text-[var(--foreground)]">{h}</th>
                              ))}
                            </tr>
                          </thead>
                        )}
                        <tbody>
                          {tableRows.map((row, r) => (
                            <tr key={r} className="border-b border-[var(--border)] last:border-0">
                              {row.map((cell, c) => (
                                <td key={c} className="px-4 py-3 text-[var(--muted-foreground)]">{cell}</td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Contextual links */}
      {(relatedLinks.length > 0 || availableServices.length > 0) && (
        <section className="w-full border-y border-[var(--border)] bg-[var(--surface)]">
          <div className="mx-auto max-w-6xl px-6 py-10 grid grid-cols-1 md:grid-cols-2 gap-10">
            {relatedLinks.length > 0 && (
              <div>
                <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--foreground)]">Related Reading</h2>
                <ul className="mt-4 space-y-2">
                  {relatedLinks.map((l, i) => (
                    <li key={i}>
                      <Link href={safeHref(l.href)} className="inline-flex items-center gap-2 text-sm text-[var(--muted-foreground)] hover:text-[var(--primary)] transition-colors">
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        {l.label || "Read more"}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {availableServices.length > 0 && (
              <div>
                <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--foreground)]">Platform Capabilities in This Engagement</h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {availableServices.map((s, i) => (
                    <li key={i}>
                      <Link href={safeHref(s.href)} className="inline-block rounded-md border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-1.5 text-xs text-[var(--muted-foreground)] hover:border-[var(--primary)] hover:text-[var(--primary)] transition-colors">
                        {s.label || "Capability"}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      )}

      {/* FAQ accordion */}
      {faqs.length > 0 && (
        <section className="w-full bg-[var(--background)]">
          <div className="mx-auto max-w-4xl px-6 py-16">
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-[var(--foreground)]">Frequently Asked Questions</h2>
            <div className="mt-8 divide-y divide-[var(--border)] rounded-xl border border-[var(--border)] bg-[var(--surface-alt)]">
              {faqs.map((faq, i) => (
                <details key={i} className="group px-5 py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-medium text-[var(--foreground)]">
                    {typeof faq.question === "string" ? faq.question : ""}
                    <ChevronRight className="h-4 w-4 shrink-0 text-[var(--muted-foreground)] transition-transform group-open:rotate-90" aria-hidden="true" />
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--muted-foreground)]">{typeof faq.answer === "string" ? faq.answer : ""}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related case studies */}
      <section className="w-full border-t border-[var(--border)] bg-[var(--surface)]">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">Related Case Studies</h2>
          <p className="mt-2 text-sm text-[var(--muted-foreground)]">More platform engineering teams running CadenceOps in production.</p>
          <div className="mt-8">
            <DynamicPostFeed postTypeSlug="case-studies" contextual={{ currentSlug: data.slug, tags }} limit={3} />
          </div>
        </div>
      </section>

      {/* High-contrast closing CTA band */}
      <section className="w-full bg-slate-900 text-white">
        <div className="mx-auto max-w-6xl px-6 py-16 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-white">{ctaHeadline}</h2>
            <p className="mt-4 text-base leading-relaxed text-neutral-200">{ctaDescription}</p>
          </div>
          <div className="flex flex-wrap gap-4 shrink-0">
            <Link
              href={ctaButtonLink}
              data-open-quote="true"
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--primary)] px-7 py-3.5 text-sm font-semibold text-white shadow-lg transition-opacity hover:opacity-90"
            >
              {ctaButtonText}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/case-studies"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-600 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white"
            >
              Browse all case studies
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default CaseStudyTemplate;
