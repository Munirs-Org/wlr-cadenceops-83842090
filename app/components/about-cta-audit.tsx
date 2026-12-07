"use client";

import { useState } from "react";
import Link from "next/link";

export default function AboutCtaAudit() {
  const [email, setEmail] = useState("");
  const [provider, setProvider] = useState("");
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    setStatus("Opening your audit request...");
    const target = document.querySelector<HTMLElement>("[data-open-quote]");
    if (target) target.click();
    setPending(false);
    setStatus("Audit request started. Complete the details in the request form.");
  }

  return (
    <section
      aria-labelledby="about-cta-heading"
      className="w-full bg-[var(--accent)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-12 md:items-center">
          <div className="md:col-span-6">
            <p className="mb-4 text-xs font-mono uppercase tracking-[0.2em] text-slate-300">
              Get Started
            </p>
            <h2
              id="about-cta-heading"
              className="text-3xl md:text-4xl font-semibold tracking-tight text-white"
            >
              Ready to rightsize your workloads?
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-slate-300">
              Book a technical architecture demo and we will map your first
              savings within two weeks.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                data-open-quote
                className="inline-flex items-center justify-center whitespace-nowrap rounded-md bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                Submit Audit Request
              </button>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-md border border-slate-500 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                Book a technical architecture demo
              </Link>
              <a
                href="tel:+14155550194"
                className="text-sm font-medium text-slate-300 underline-offset-4 hover:text-white hover:underline"
              >
                Call +1 (415) 555-0194
              </a>
            </div>
          </div>

          <div className="md:col-span-5 md:col-start-8">
            <form
              onSubmit={handleSubmit}
              className="rounded-lg border border-slate-700 bg-slate-900/60 p-6 md:p-8"
            >
              <div className="mb-5">
                <label
                  htmlFor="audit-provider"
                  className="mb-2 block text-sm font-medium text-white"
                >
                  Cluster provider
                </label>
                <select
                  id="audit-provider"
                  name="provider"
                  required
                  value={provider}
                  onChange={(e) => setProvider(e.target.value)}
                  className="w-full rounded-md border border-slate-700 bg-slate-950/60 px-3 py-2.5 text-sm text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  <option value="" disabled>
                    Select a provider
                  </option>
                  <option value="eks">Amazon EKS</option>
                  <option value="gke">Google GKE</option>
                  <option value="aks">Azure AKS</option>
                  <option value="self-managed">Self-managed Kubernetes</option>
                  <option value="multi">Multi-cloud</option>
                </select>
              </div>
              <div className="mb-6">
                <label
                  htmlFor="audit-email"
                  className="mb-2 block text-sm font-medium text-white"
                >
                  Work email
                </label>
                <input
                  id="audit-email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full rounded-md border border-slate-700 bg-slate-950/60 px-3 py-2.5 text-sm text-white placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                />
              </div>
              <button
                type="submit"
                disabled={pending}
                className="w-full rounded-md bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                Submit Audit Request
              </button>
              <p aria-live="polite" className="mt-3 min-h-[1.25rem] text-xs text-slate-300">
                {status}
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
