import React from "react";
import Link from "next/link";
import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";
import { Activity, ChevronRight, Gauge, Server, ShieldCheck, Sparkles } from "lucide-react";

export interface CaseStudySectionStat {
  value: string;
  label: string;
}

export interface CaseStudySectionTable {
  headers?: string[];
  rows?: string[][];
}

export interface CaseStudySection {
  id?: string;
  eyebrow?: string;
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  stats?: CaseStudySectionStat[];
  table?: CaseStudySectionTable;
  layoutHint?: string;
}

export interface CaseStudyFaq {
  question: string;
  answer: string;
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
  features?: { title?: string; description?: string }[];
  process?: { steps?: { stepNumber?: number; title?: string; description?: string }[] };
  seoMetadata?: {
    metaTitle?: string;
    metaDescription?: string;
    firstH2?: string;
  };
  faqs?: CaseStudyFaq[];
  relatedLinks?: { label?: string; href?: string }[];
  availableServices?: { label?: string; href?: string }[];
  parentService?: { label?: string; href?: string } | string;
  parentArea?: { label?: string; href?: string } | string;
  cta?: {
    headline?: string;
    description?: string;
    buttonText?: string;
    buttonLink?: string;
  };
}

function isSafeImageSrc(src?: string): boolean {
  if (!src || src.trim() === "") return false;
  const lower = src.toLowerCase();
  if (lower.includes("/api/sites/")) return false;
  if (lower.includes("localhost")) return false;
  return true;
}

function linkLabel(entry: { label?: string; href?: string } | string): { label: string; href: string } | null {
  if (typeof entry === "string") {
    return entry.trim() !== "" ? { label: entry, href: "#" } : null;
  }
  if (!entry || typeof entry !== "object") return null;
  const label = typeof entry.label === "string" ? entry.label : "";
  const href = typeof entry.href === "string" ? entry.href : "";
  if (label.trim() === "") return null;
  return { label, href: href.trim() !== "" ? href : "#" };
}

function normalizeParent(
  parent: { label?: string; href?: string } | string | undefined
): { label: string; href: string } | null {
  if (!parent) return null;
  return linkLabel(parent);
}

export function CaseStudyTemplate({ data }: { data: CaseStudyData }) {
  const hero = data.hero ?? {};
  const heroHeadline = (hero.headline && hero.headline.trim() !== "" ? hero.headline : data.title) || "CadenceOps Case Study";
  const heroSubheadline = hero.subheadline ?? "";
  const heroCtaText = hero.ctaText && hero.ctaText.trim() !== "" ? hero.ctaText : "See the Platform";
  const heroCtaLink = hero.ctaLink && hero.ctaLink.trim() !== "" ? hero.ctaLink : "/contact";

  const tags = Array.isArray(data.tags) ? data.tags : [];
  const category = typeof data.category === "string" ? data.category : "";
  const safeImage = isSafeImageSrc(data.featuredImageUrl) ? (data.featuredImageUrl as string) : "";

  const rawSections = Array.isArray(data.sections) ? data.sections : [];

  const sections: CaseStudySection[] =
    rawSections.length > 0
      ? rawSections
      : (() => {
          const synthesized: CaseStudySection[] = [];
          const overview = Array.isArray(data.overview) ? data.overview : [];
          if (overview.length > 0) {
            synthesized.push({
              id: "overview",
              eyebrow: "Overview",
              heading: data.seoMetadata?.firstH2 || "The Engagement",
              paragraphs: overview,
            });
          }
          const features = Array.isArray(data.features) ? data.features : [];
          if (features.length > 0) {
            synthesized.push({
              id: "capabilities",
              eyebrow: "Capabilities Deployed",
              heading: "What CadenceOps Put to Work",
              bullets: features
                .map((f) => (f && f.title ? `${f.title}${f.description ? ` — ${f.description}` : ""}` : ""))
                .filter((b) => b !== ""),
            });
          }
          const steps = Array.isArray(data.process?.steps) ? (data.process?.steps as { stepNumber?: number; title?: string; description?: string }[]) : [];
          if (steps.length > 0) {
            synthesized.push({
              id: "rollout",
              eyebrow: "Rollout",
              heading: "How the Rollout Unfolded",
              bullets: steps
                .map((s) =>
                  s && s.title
                    ? `${typeof s.stepNumber === "number" ? `Step ${s.stepNumber}: ` : ""}${s.title}${s.description ? ` — ${s.description}` : ""}`
                    : ""
                )
                .filter((b) => b !== ""),
            });
          }
          return synthesized;
        })();

  const faqs = Array.isArray(data.faqs) ? data.faqs : [];
  const relatedLinks = Array.isArray(data.relatedLinks) ? data.relatedLinks : [];
  const availableServices = Array.isArray(data.availableServices) ? data.availableServices : [];
  const parentService = normalizeParent(data.parentService);
  const parentArea = normalizeParent(data.parentArea);

  const cta = data.cta ?? {};
  const ctaHeadline = cta.headline && cta.headline.trim() !== "" ? cta.headline : "Ready to see your real cluster cost per service?";
  const ctaDescription = cta.description && cta.description.trim() !== "" ? cta.description : "Book a working session with a CadenceOps FinOps engineer and walk away with a rightsizing plan for your own workloads.";
  const ctaButtonText = cta.buttonText && cta.buttonText.trim() !== "" ? cta.buttonText : "Book a Demo";
  const ctaButtonLink = cta.buttonLink && cta.buttonLink.trim() !== "" ? cta.buttonLink : "/contact";

  const contextTags = tags.slice(0, 6);

  return (
    <div className="flex-1 min-h-screen bg-[var(--background)] text-[var(--foreground)] flex flex-col">
      {/* ── Editorial split hero ─────────────────────────────── */}
      <section className="relative w-full wlr-bg-dots overflow-hidden border-b border-[var(--border)]">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(29,78,216,0.06), transparent 70%)",
          }}
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-6xl px-6 pt-14 pb-16 lg:pt-20 lg:pb-20">
          <div className="grid gap-10 lg:grid-cols-[7fr_5fr] lg:gap-14 items-start">
            {/* Left: headline + narrative */}
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-1 text-xs font-medium text-[var(--muted-foreground)]">
                  <Sparkles className="h-3.5 w-3.5 text-[var(--primary)]" aria-hidden="true" />
                  Case Study
                </span>
                {category.trim() !== "" && (
                  <span className="inline-flex items-center rounded-full bg-[var(--primary)] px-3 py-1 text-xs font-semibold text-white">
                    {category}
                  </span>
                )}
                {contextTags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-1 text-xs text-[var(--muted-foreground)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight text-[var(--foreground)]">
                {heroHeadline}
              </h1>
              {heroSubheadline.trim() !== "" && (
                <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-[var(--muted-foreground)]">
                  {heroSubheadline}
                </p>
              )}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href={heroCtaLink}
                  data-open-quote="true"
                  className="inline-flex items-center gap-2 rounded-lg bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                >
                  {heroCtaText}
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                {parentService && (
                  <Link
                    href={parentService.href}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--primary)] underline-offset-4 hover:underline"
                  >
                    Part of {parentService.label}
                  </Link>
                )}
              </div>
            </div>

            {/* Right: featured media / KPI proof frame */}
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-alt)] p-2 shadow-sm">
              {safeImage !== "" ? (
                <img
                  src={safeImage}
                  alt={`${heroHeadline} — CadenceOps case study featured visual`}
                  loading="eager"
                  decoding="sync"
                  className="w-full h-auto rounded-xl object-cover"
                />
              ) : (
                <div className="rounded-xl bg-slate-900 p-6 text-white">
                  <div className="flex items-center gap-2 text-xs font-medium text-neutral-300 mb-4">
                    <Gauge className="h-4 w-4" aria-hidden="true" />
                    CadenceOps Telemetry
                  </div>
                  <div className="space-y-3">
                    {[
                      { label: "Allocated vs. used", value: "94.2%" },
                      { label: "Idle capacity reclaimed", value: "$41k/mo" },
                      { label: "Autoscale response", value: "< 90s" },
                    ].map((row) => (
                      <div
                        key={row.label}
                        className="flex items-center justify-between rounded-lg bg-white/5 px-4 py-3"
                      >
                        <span className="text-sm text-neutral-200">{row.label}</span>
                        <span className="text-sm font-semibold text-white">{row.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── Telemetry / highlights strip ─────────────────────── */}
      <section className="w-full border-b border-[var(--border)] bg-[var(--surface-alt)]">
        <div className="mx-auto max-w-6xl px-6 py-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { icon: Activity, label: "Continuous cost telemetry", note: "Per-namespace, per-workload" },
              { icon: Gauge, label: "Rightsizing recommendations", note: "Applied via GitOps" },
              { icon: ShieldCheck, label: "Spend guardrails", note: "Policy-enforced budgets" },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--primary)]/10 text-[var(--primary)]">
                  <item.icon className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[var(--foreground)]">{item.label}</p>
                  <p className="text-xs text-[var(--muted-foreground)]">{item.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Deep body: left-rail eyebrow + sticky heading ────── */}
      <section className="w-full">
        <div className="mx-auto max-w-6xl px-6 py-14 lg:py-20">
          <div className="space-y-16 lg:space-y-24">
            {sections.map((section, idx) => {
              const paragraphs = Array.isArray(section.paragraphs) ? section.paragraphs : [];
              const bullets = Array.isArray(section.bullets) ? section.bullets : [];
              const stats = Array.isArray(section.stats) ? section.stats : [];
              const tableHeaders = section.table?.headers ?? [];
              const tableRows = section.table?.rows ?? [];
              const heading = section.heading ?? "";
              const eyebrow = section.eyebrow ?? "";
              const sectionId = section.id ?? `section-${idx}`;
              const isWide = section.layoutHint === "wide" || section.layoutHint === "full";

              return (
                <article key={sectionId} id={sectionId} className="grid gap-8 lg:grid-cols-[3fr_9fr] lg:gap-12">
                  {/* Left rail: eyebrow + sticky heading */}
                  <div>
                    <div className="lg:sticky lg:top-24">
                      {eyebrow.trim() !== "" && (
                        <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[var(--primary)]">
                          {eyebrow}
                        </p>
                      )}
                      <h2 className="text-2xl lg:text-3xl font-bold tracking-tight text-[var(--foreground)] leading-snug">
                        {heading}
                      </h2>
                      <div className="mt-4 h-1 w-12 rounded-full bg-[var(--primary)]" aria-hidden="true" />
                    </div>
                  </div>

                  {/* Right: deep body */}
                  <div className={isWide ? "lg:col-span-9" : ""}>
                    <div className="space-y-5">
                      {paragraphs.map((para, pIdx) => (
                        <p key={pIdx} className="text-base leading-relaxed text-[var(--muted-foreground)]">
                          {para}
                        </p>
                      ))}
                    </div>

                    {stats.length > 0 && (
                      <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {stats.map((stat, sIdx) => (
                          <div
                            key={sIdx}
                            className="rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] px-5 py-4"
                          >
                            <p className="text-2xl font-bold text-[var(--primary)]">{stat.value}</p>
                            <p className="mt-1 text-sm text-[var(--muted-foreground)]">{stat.label}</p>
                          </div>
                        ))}
                      </div>
                    )}

                    {bullets.length > 0 && (
                      <ul className="mt-8 space-y-3">
                        {bullets.map((bullet, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-3">
                            <span
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--primary)]"
                              aria-hidden="true"
                            />
                            <span className="text-base leading-relaxed text-[var(--muted-foreground)]">
                              {bullet}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {tableRows.length > 0 && (
                      <div className="mt-8 overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--surface-alt)]">
                        <table className="w-full min-w-[480px] text-left text-sm">
                          {tableHeaders.length > 0 && (
                            <thead>
                              <tr className="border-b border-[var(--border)] bg-[var(--surface)]">
                                {tableHeaders.map((header, hIdx) => (
                                  <th
                                    key={hIdx}
                                    scope="col"
                                    className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground)]"
                                  >
                                    {header}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                          )}
                          <tbody>
                            {tableRows.map((row, rIdx) => (
                              <tr
                                key={rIdx}
                                className="border-b border-[var(--border)] last:border-b-0"
                              >
                                {row.map((cell, cIdx) => (
                                  <td
                                    key={cIdx}
                                    className={
                                      cIdx === 0
                                        ? "px-4 py-3 font-medium text-[var(--foreground)]"
                                        : "px-4 py-3 text-[var(--muted-foreground)]"
                                    }
                                  >
                                    {cell}
                                  </td>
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

          {/* Contextual link rails */}
          {(relatedLinks.length > 0 || availableServices.length > 0 || parentArea) && (
            <div className="mt-16 grid gap-6 sm:grid-cols-2 rounded-2xl border border-[var(--border)] bg-[var(--surface-alt)] p-6 lg:p-8">
              {availableServices.length > 0 && (
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-wide text-[var(--foreground)] mb-3">
                    CadenceOps capabilities in this engagement
                  </h3>
                  <ul className="space-y-2">
                    {availableServices.map((svc, i) => {
                      const item = linkLabel(svc);
                      if (!item) return null;
                      return (
                        <li key={i}>
                          <Link
                            href={item.href}
                            className="inline-flex items-center gap-1.5 text-sm text-[var(--primary)] underline-offset-4 hover:underline"
                          >
                            {item.label}
                            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
              {(relatedLinks.length > 0 || parentArea) && (
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-wide text-[var(--foreground)] mb-3">
                    Further reading
                  </h3>
                  <ul className="space-y-2">
                    {parentArea && (
                      <li>
                        <Link
                          href={parentArea.href}
                          className="inline-flex items-center gap-1.5 text-sm text-[var(--primary)] underline-offset-4 hover:underline"
                        >
                          {parentArea.label}
                          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </li>
                    )}
                    {relatedLinks.map((rl, i) => {
                      const item = linkLabel(rl);
                      if (!item) return null;
                      return (
                        <li key={i}>
                          <Link
                            href={item.href}
                            className="inline-flex items-center gap-1.5 text-sm text-[var(--primary)] underline-offset-4 hover:underline"
                          >
                            {item.label}
                            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* ── FAQ accordion ────────────────────────────────────── */}
      {faqs.length > 0 && (
        <section className="w-full border-t border-[var(--border)] bg-[var(--surface-alt)]">
          <div className="mx-auto max-w-4xl px-6 py-14 lg:py-20">
            <h2 className="text-2xl lg:text-3xl font-bold tracking-tight text-[var(--foreground)]">
              Questions platform teams ask about this engagement
            </h2>
            <div className="mt-8 divide-y divide-[var(--border)] rounded-xl border border-[var(--border)] bg-[var(--surface)]">
              {faqs.map((faq, idx) => (
                <details key={idx} className="group px-5 py-4">
                  <summary className="flex cursor-pointer items-center justify-between gap-4 text-base font-semibold text-[var(--foreground)] marker:hidden [&::-webkit-details-marker]:hidden">
                    <span>{faq.question}</span>
                    <span
                      className="shrink-0 text-[var(--primary)] transition-transform group-open:rotate-45"
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--muted-foreground)]">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Related case studies band ────────────────────────── */}
      <section className="w-full border-t border-[var(--border)]">
        <div className="mx-auto max-w-6xl px-6 py-14 lg:py-20">
          <div className="mb-8 flex items-center gap-3">
            <Server className="h-5 w-5 text-[var(--primary)]" aria-hidden="true" />
            <h2 className="text-2xl font-bold tracking-tight text-[var(--foreground)]">
              Related Case Studies
            </h2>
          </div>
          <DynamicPostFeed
            postTypeSlug="case-studies"
            contextual={{ currentSlug: data.slug ?? "", tags: contextTags }}
            limit={3}
          />
        </div>
      </section>

      {/* ── High-contrast closing CTA band ───────────────────── */}
      <section className="w-full bg-slate-900 text-white">
        <div className="mx-auto max-w-6xl px-6 py-14 lg:py-20">
          <div className="grid gap-8 lg:grid-cols-[8fr_4fr] lg:items-center">
            <div>
              <h2 className="text-2xl lg:text-4xl font-bold tracking-tight text-white leading-snug">
                {ctaHeadline}
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-neutral-200">
                {ctaDescription}
              </p>
            </div>
            <div className="flex lg:justify-end">
              <Link
                href={ctaButtonLink}
                data-open-quote="true"
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--primary)] px-7 py-3.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                {ctaButtonText}
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default CaseStudyTemplate;
