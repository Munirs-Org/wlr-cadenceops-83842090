"use client";

import { useState } from "react";
import Link from "next/link";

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
    window.setTimeout(() => setStatus("success"), 600);
  }

  return (
    <section
      id="audit-conversion-band"
      aria-labelledby="audit-conversion-heading"
      className="w-full bg-[var(--accent)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-blue-400">
              Get started
            </p>
            <h2
              id="audit-conversion-heading"
              className="mt-4 text-balance text-3xl font-semibold tracking-tight text-white md:text-4xl"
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
                className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--accent)]"
              >
                Start a free cluster audit
              </button>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-md border border-white/40 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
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

          <div className="rounded-xl border border-white/15 bg-white/5 p-6 md:p-8">
            <h3 className="text-lg font-semibold text-white">Request a cluster audit</h3>
            <p className="mt-1 text-sm text-slate-300">
              Tell us where your clusters run and we will follow up.
            </p>
            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              <div>
                <label
                  htmlFor="audit-provider"
                  className="block text-sm font-medium text-slate-200"
                >
                  Cluster provider
                </label>
                <select
                  id="audit-provider"
                  name="provider"
                  required
                  value={provider}
                  onChange={(e) => setProvider(e.target.value)}
                  className="mt-1.5 w-full rounded-md border border-white/20 bg-[#0f172a] px-3 py-2.5 text-sm text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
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
                  htmlFor="audit-email"
                  className="block text-sm font-medium text-slate-200"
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
                  className="mt-1.5 w-full rounded-md border border-white/20 bg-[#0f172a] px-3 py-2.5 text-sm text-white placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                />
              </div>
              <button
                type="submit"
                disabled={status === "pending"}
                className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "pending" && (
                  <span
                    aria-hidden="true"
                    className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
                  />
                )}
                {status === "pending" ? "Submitting" : "Request audit"}
              </button>
              <p aria-live="polite" className="text-sm tabular-nums text-neutral-200">
                {status === "success" && (
                  <span className="text-emerald-400">
                    Request received. We will reach out within one business day.
                  </span>
                )}
                {status === "error" && (
                  <span className="text-red-400">
                    Please choose a provider and enter a valid email address.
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
