"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Loader2 } from "lucide-react";

export default function FaqCtaForm() {
  const [provider, setProvider] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "pending" | "success" | "error">("idle");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!provider || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      return;
    }
    setStatus("pending");
    window.dispatchEvent(
      new CustomEvent("wlr:open-quote", {
        detail: {
          mode: "quote",
          source: "faq-cta-form",
          provider,
          email,
        },
      })
    );
    setStatus("success");
  }

  return (
    <section
      aria-labelledby="faq-cta-heading"
      className="w-full bg-[#0f172a] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-blue-400">
              Get started
            </p>
            <h2
              id="faq-cta-heading"
              className="mt-4 text-3xl font-semibold tracking-tight text-white text-balance md:text-4xl"
            >
              Ready for automated Kubernetes cost optimization?
            </h2>
            <p className="mt-4 max-w-md text-base text-slate-300">
              Rightsize workloads, orchestrate GPU and spot capacity, and govern
              spend across every cluster.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                data-open-quote
                data-quote-mode="quote"
                className="inline-flex items-center gap-2 rounded-md bg-[var(--color-primary)] px-6 py-3 text-sm font-semibold text-[var(--color-accent-contrast)] transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f172a]"
              >
                Start a free cluster audit
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-md border border-slate-600 px-6 py-3 text-sm font-semibold text-white transition hover:border-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f172a]"
              >
                Contact us
              </Link>
              <a
                href="tel:+14155550194"
                className="text-sm font-medium text-slate-300 underline-offset-4 hover:text-white hover:underline"
              >
                +1 (415) 555-0194
              </a>
            </div>
          </div>

          <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-6 md:p-8">
            <h3 className="text-lg font-semibold text-white">
              Request your cluster audit
            </h3>
            <form className="mt-6 space-y-4" onSubmit={handleSubmit} noValidate>
              <div>
                <label
                  htmlFor="faq-cta-provider"
                  className="mb-1.5 block text-sm font-medium text-slate-200"
                >
                  Cluster provider
                </label>
                <select
                  id="faq-cta-provider"
                  name="provider"
                  required
                  value={provider}
                  onChange={(e) => setProvider(e.target.value)}
                  className="w-full rounded-md border border-slate-600 bg-slate-800 px-3 py-2.5 text-sm text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  <option value="" disabled>
                    Select a provider
                  </option>
                  <option value="eks">Amazon EKS</option>
                  <option value="gke">Google GKE</option>
                  <option value="aks">Azure AKS</option>
                  <option value="self-managed">Self-managed Kubernetes</option>
                  <option value="multi-cloud">Multi-cloud</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="faq-cta-email"
                  className="mb-1.5 block text-sm font-medium text-slate-200"
                >
                  Work email
                </label>
                <input
                  id="faq-cta-email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full rounded-md border border-slate-600 bg-slate-800 px-3 py-2.5 text-sm text-white placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                />
              </div>
              <button
                type="submit"
                disabled={status === "pending"}
                className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[var(--color-primary)] px-6 py-3 text-sm font-semibold text-[var(--color-accent-contrast)] transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {status === "pending" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    Submitting
                  </>
                ) : (
                  "Request audit"
                )}
              </button>
              <p aria-live="polite" className="min-h-[1.25rem] text-sm text-neutral-200">
                {status === "success" && (
                  <span className="text-emerald-400">
                    Request received. We will reach out within one business day.
                  </span>
                )}
                {status === "error" && (
                  <span className="text-red-400">
                    Please select a provider and enter a valid work email.
                  </span>
                )}
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
